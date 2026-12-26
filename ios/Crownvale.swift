import UIKit
import WebKit
import AVFoundation

@main
final class CrownvaleApp: UIResponder, UIApplicationDelegate {}

final class GameScene: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private let game = GameController()

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: scene)
        window.rootViewController = game
        self.window = window
        window.makeKeyAndVisible()
    }

    func sceneWillResignActive(_ scene: UIScene) {
        game.setPlaying(false)
    }

    func sceneDidBecomeActive(_ scene: UIScene) {
        game.setPlaying(true)
    }
}

// A separate message handler avoids a controller -> WebKit -> controller cycle.
final class CheckpointWriter: NSObject, WKScriptMessageHandler {
    private let url: URL
    private let queue = DispatchQueue(label: "games.crownvale.realm.save")

    init(url: URL) {
        self.url = url
    }

    func snapshot() throws -> String {
        try queue.sync {
            guard FileManager.default.fileExists(atPath: url.path) else { return "" }
            let data = try Data(contentsOf: url)
            guard data.count <= 7_200_000 else { throw CocoaError(.fileReadCorruptFile) }
            return data.base64EncodedString()
        }
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "checkpoint", message.frameInfo.isMainFrame,
              message.frameInfo.request.url?.isFileURL == true,
              let path = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "GameWeb"),
              message.frameInfo.request.url?.standardizedFileURL.path == path.standardizedFileURL.path,
              let data = message.body as? String, data.utf16.count <= 1_800_000, data.hasPrefix("{") else { return }
        let payload = Data(data.utf8)
        let view = message.webView
        queue.async { [url] in
            do {
                try payload.write(to: url, options: .atomic)
            } catch {
                NSLog("Checkpoint write failed: %@", error.localizedDescription)
                DispatchQueue.main.async {
                    view?.evaluateJavaScript("window.toast?.('Device backup failed. Export a recovery code.')")
                }
            }
        }
    }
}

final class GameController: UIViewController, WKNavigationDelegate {
    private var browser: WKWebView?
    private var writer: CheckpointWriter?
    private var source: URL?
    private var playing = false
    private var interrupted = false
    private var recovering = false
    private var retry: UIButton?
    override var prefersStatusBarHidden: Bool { true }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 33/255, green: 27/255, blue: 41/255, alpha: 1)
        NotificationCenter.default.addObserver(self, selector: #selector(audioChanged(_:)),
                                               name: AVAudioSession.interruptionNotification, object: nil)
        do {
            try AVAudioSession.sharedInstance().setCategory(.ambient, mode: .default)
        } catch {
            NSLog("Could not configure game audio: %@", error.localizedDescription)
        }
        start()
    }

    @objc private func retryOpening() {
        recovering = false
        start()
    }

    private func start() {
        retry?.removeFromSuperview()
        retry = nil
        do {
            guard let url = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "GameWeb"),
                  let bridge = Bundle.main.url(forResource: "Checkpoint", withExtension: "js") else {
                throw CocoaError(.fileNoSuchFile)
            }
            if writer == nil {
                let base = try FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask,
                                                       appropriateFor: nil, create: true)
                writer = CheckpointWriter(url: base.appendingPathComponent("kingdom.json"))
            }
            guard let writer = writer else { return }
            let archive = try writer.snapshot()
            let js = try String(contentsOf: bridge, encoding: .utf8)
                .replacingOccurrences(of: "__CROWN_CHECKPOINT__", with: archive)
            let config = WKWebViewConfiguration()
            config.websiteDataStore = .default()
            config.allowsInlineMediaPlayback = true
            config.userContentController.add(writer, name: "checkpoint")
            config.userContentController.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentStart,
                                                                      forMainFrameOnly: true))
            let game = WKWebView(frame: view.bounds, configuration: config)
            game.autoresizingMask = [.flexibleWidth, .flexibleHeight]
            game.isOpaque = false
            game.scrollView.contentInsetAdjustmentBehavior = .never
            game.scrollView.bounces = false
            game.scrollView.isScrollEnabled = false
            game.allowsBackForwardNavigationGestures = false
            game.allowsLinkPreview = false
            game.navigationDelegate = self
            browser?.navigationDelegate = nil
            browser?.removeFromSuperview()
            browser = game
            source = url
            view.addSubview(game)
            game.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        } catch {
            showRecovery(error.localizedDescription)
        }
    }

    func setPlaying(_ active: Bool) {
        playing = active
        syncActivity()
    }

    @objc private func audioChanged(_ notification: Notification) {
        guard let raw = notification.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
              let kind = AVAudioSession.InterruptionType(rawValue: raw) else { return }
        DispatchQueue.main.async { [weak self] in
            self?.interrupted = kind == .began
            self?.syncActivity()
        }
    }

    private func syncActivity() {
        let request = playing && !interrupted ? "window.crownResume?.()" : "window.crownPause?.()"
        browser?.evaluateJavaScript(request)
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard action.targetFrame?.isMainFrame == true,
              let url = action.request.url, url.isFileURL,
              url.standardizedFileURL.path == source?.standardizedFileURL.path else {
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        let probe = "typeof window.crownResume === 'function' && !document.getElementById('boot')"
        webView.evaluateJavaScript(probe) { [weak self, weak webView] result, error in
            guard let self = self, let source = webView, source === self.browser else { return }
            if result as? Bool != true {
                self.showRecovery(error?.localizedDescription ?? "Offline game did not start.")
            }
        }
        if !playing || interrupted { syncActivity() }
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        guard webView === browser else { return }
        if recovering {
            showRecovery("The game process stopped twice.")
            return
        }
        recovering = true
        start()
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        showRecovery(error.localizedDescription)
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        showRecovery(error.localizedDescription)
    }

    private func showRecovery(_ description: String) {
        NSLog("Game startup: %@", description)
        guard retry == nil else { return }
        var config = UIButton.Configuration.filled()
        config.title = "Retry opening Crownvale"
        config.baseBackgroundColor = UIColor(red: 0.51, green: 0.19, blue: 0.10, alpha: 1)
        let button = UIButton(configuration: config)
        button.translatesAutoresizingMaskIntoConstraints = false
        button.addTarget(self, action: #selector(retryOpening), for: .touchUpInside)
        view.addSubview(button)
        NSLayoutConstraint.activate([
            button.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            button.centerYAnchor.constraint(equalTo: view.centerYAnchor),
            button.heightAnchor.constraint(greaterThanOrEqualToConstant: 50)
        ])
        retry = button
    }
}

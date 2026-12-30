# Crownvale 28.1 | iPhone and iPad source

**Source preview, build 54.** Native compilation, simulator startup, device testing, signing and review remain open. The shared web game, local web assets, AppIcon, a UIKit scene, a WebKit view and a native save mirror are included. No certificate, profile or development team is bundled.

## Rebuild on a Mac

1. Use a Mac with Xcode and a compatible iOS simulator. Check [Apple's submission requirements](https://developer.apple.com/news/upcoming-requirements/) before selecting release tooling.
2. Run the following from the repository root after any change under `web/`. Node is used only to stage content. The shared game is copied into `ios/GameWeb` with fonts and audio embedded. A stale extra file halts staging. Inspect and move the stale resource before retrying.
3. For simulator QA, build the shared scheme. A device build requires a registered identifier and signing team. Configure those in Signing & Capabilities in Xcode. Verify the game still opens without a network on a clean installation.

```sh
node ios/prepare.cjs
plutil -lint ios/Info.plist ios/PrivacyInfo.xcprivacy ios/Crownvale.xcodeproj/project.pbxproj
xcodebuild -project ios/Crownvale.xcodeproj -scheme Crownvale -configuration Debug \
  -destination 'generic/platform=iOS Simulator' -derivedDataPath "$PWD/ios-build" \
  CODE_SIGNING_ALLOWED=NO build
open ios/Crownvale.xcodeproj
```

The deployment target is iOS 16.4. Test a selected simulator and physical devices. Review the draft privacy manifest against the compiled archive. The package identifier in source is a proposed identifier with no registration claim.

## Runtime and data

- The scene uses [local-file loading in WKWebView](https://developer.apple.com/documentation/webkit/wkwebview/loadfileurl%28_%3Aallowingreadaccessto%3A%29) with access limited to GameWeb. A navigation delegate accepts the local game page only. Network connections are blocked in the staged content policy. The package has no server dependency.
- WebKit's default data store holds the regular primary and backup slots. A main-frame script mirrors accepted primary writes to Application Support/kingdom.json through a serial queue and atomic file replacement. On startup a valid browser record takes precedence. A missing or invalid record can fall back to the native copy. The mirror is asynchronous. A sudden termination during a write may leave it a checkpoint behind. Keep a manual recovery code before device or signing changes. Use Settings > Save transfer & recovery to move a kingdom between platforms.
- The scene forwards pause, foreground and audio interruption events. It requests a single automatic reload on [WebKit process termination](https://developer.apple.com/documentation/webkit/wknavigationdelegate/webviewwebcontentprocessdidterminate%28_%3A%29), verifies the game boot screen cleared, then requires a manual retry after a repeated failure. Check silent mode, headphones, VoiceOver and interruptions on hardware.
- Run the [release checklist](../docs/RELEASE.md) before distributing an archive. Assess native value, accessibility and minimum functionality against [App Review](https://developer.apple.com/app-store/review/guidelines/).

## Checks completed outside Xcode

`node tests/ios43.cjs` rebuilds the offline payload, checks package references and the 1024 px RGB icon, compares all bundled audio bytes, launches an offline touch browser, tests pause, resize and reload, and simulates checkpoint loss and a stale mirror. Requires Playwright and Chrome. This harness uses Chromium and a test message handler.

`python ios/validate.py` separately checks the Swift grammar, OpenStep project graph, target membership, shared scheme, Info.plist and privacy manifest. Its optional dependencies are `openstep-parser==2.0.3`, `tree-sitter==0.28.1` and `tree-sitter-swift==0.7.4`. A Swift compiler, Apple frameworks, simulator and device checks are still required.

## Device acceptance

- On first launch, start offline and allow audio with a tap. Verify music, effect pan, mute and restoration after calls. Check a device with a cutout and an iPad in both orientations.
- Move in a crowded district and a Frontier, test gestures, choose a trade and leave a puzzle unfinished. Force quit, reopen and compare inventory and current progress. Repeat during updates and after memory pressure.
- Test recovery from an intentionally discarded browser store on a disposable QA installation. Confirm a valid save code restores data before testing removal. Confirm retries do not run endlessly.
- Check frame pacing, battery, temperature and local data size over long sessions before an external test. Verify official SDK, privacy and store requirements at submission time.

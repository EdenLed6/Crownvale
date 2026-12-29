package games.crownvale.realm;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.ActivityNotFoundException;
import android.content.pm.PackageInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.util.AtomicFile;
import android.webkit.JavascriptInterface;
import java.io.File;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import android.view.DisplayCutout;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.MimeTypeMap;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import java.io.IOException;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;
import java.util.Locale;

public final class RealmActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/index.html";
    private static final String POLICY = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self'; manifest-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
    private static Map<String, String> responseHeaders() {
        Map<String, String> headers = new HashMap<>();
        headers.put("Content-Security-Policy", POLICY);
        headers.put("X-Content-Type-Options", "nosniff");
        headers.put("Cache-Control", "no-store");
        return headers;
    }
    private static final String PAUSE = "typeof window.crownPause === 'function' && window.crownPause()";
    private static final String RESUME = "typeof window.crownResume === 'function' && window.crownResume()";
    // This local-only WebView can access one fixed, private checkpoint.
    public static final class Checkpoint {
        private final AtomicFile file;

        Checkpoint(File dir) {
            file = new AtomicFile(new File(dir, "kingdom.json"));
        }

        @JavascriptInterface public synchronized String read() {
            try {
                return new String(file.readFully(), StandardCharsets.UTF_8);
            } catch (IOException err) {
                if (file.getBaseFile().exists()) Log.e("Crownvale", "Checkpoint read failed", err);
                return "";
            }
        }

        @JavascriptInterface public synchronized boolean write(String data) {
            if (data == null || data.length() > 1800000 || !data.startsWith("{")) return false;
            FileOutputStream out = null;
            try {
                out = file.startWrite();
                out.write(data.getBytes(StandardCharsets.UTF_8));
                out.getFD().sync();
                file.finishWrite(out);
                return true;
            } catch (IOException err) {
                file.failWrite(out);
                Log.e("Crownvale", "Checkpoint write failed", err);
                return false;
            }
        }
    }

    private FrameLayout bounds;
    private WebView game;
    private long pageGeneration;
    private long blockThrough = Long.MAX_VALUE;
    private boolean reportedEarly;
    private AlertDialog dialog;
    private boolean backPending, resumed;
    private String renderer = "Unavailable";

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        // A slow graphics sync can block dispatchTouchEvent itself during startup.
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
        } else if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams params = getWindow().getAttributes();
            params.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_NEVER;
            getWindow().setAttributes(params);
        }
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }
        bounds = new FrameLayout(this);
        if (Build.VERSION.SDK_INT >= 28) {
            bounds.setOnApplyWindowInsetsListener((v, insets) -> {
                DisplayCutout cutout = insets.getDisplayCutout();
                if (cutout == null) v.setPadding(0, 0, 0, 0);
                else v.setPadding(cutout.getSafeInsetLeft(), cutout.getSafeInsetTop(),
                    cutout.getSafeInsetRight(), cutout.getSafeInsetBottom());
                return insets.consumeDisplayCutout();
            });
        }
        setContentView(bounds);
        try {
            PackageInfo engine = WebView.getCurrentWebViewPackage();
            if (engine != null) renderer = engine.versionName;
            game = new WebView(this);
        } catch (RuntimeException unavailable) {
            Log.e("Crownvale", "WebView unavailable", unavailable);
            showFailure("CV01", "Enable or update Android System WebView, then try again.");
            return;
        }
        game.setBackgroundColor(Color.rgb(16, 28, 38));
        WebSettings settings = game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setTextZoom(100);
        game.setWebChromeClient(new WebChromeClient());
        game.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request.isForMainFrame() && request.hasGesture()
                        && "https://github.com/EdenLed6/Crownvale/issues".equals(request.getUrl().toString())) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl()).addCategory(Intent.CATEGORY_BROWSABLE));
                    } catch (ActivityNotFoundException unavailable) {
                        android.widget.Toast.makeText(RealmActivity.this,
                            "No browser available. Copy the support link instead.", android.widget.Toast.LENGTH_LONG).show();
                    }
                    return true;
                }
                return !request.isForMainFrame() || !START.equals(request.getUrl().toString());
            }

            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                String path = url.getPath();
                if (isLocal(url) && "GET".equals(request.getMethod()) && path != null &&
                        path.startsWith("/") && path.lastIndexOf('/') == 0 && !path.contains("..") &&
                        path.equals(url.getEncodedPath()) && url.getQuery() == null &&
                        request.isForMainFrame() == START.equals(url.toString())) {
                    String asset = path.substring(1);
                    try {
                        String type = mime(asset);
                        String charset = type.startsWith("text/") ? "UTF-8" : null;
                        return new WebResourceResponse(type, charset, 200, "OK",
                            responseHeaders(), getAssets().open(asset));
                    } catch (IOException error) {
                        Log.w("Crownvale", "Missing packaged asset " + asset, error);
                    }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    Collections.emptyMap(), null);
            }

            @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame() && game == view) {
                    showFailure("CV02", "The game page could not open. Check that WebView is enabled.");
                }
            }

            @Override public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse error) {
                if (request.isForMainFrame() && game == view) {
                    showFailure("CV03", "The installed game files are incomplete. Install a compatible update.");
                }
            }

            @Override public void onPageStarted(WebView view, String url, android.graphics.Bitmap icon) {
                if (view != game) return;
                pageGeneration++;
                getWindow().addFlags(WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE);
                blockThrough = Long.MAX_VALUE;
                reportedEarly = false;
            }

            @Override public void onPageFinished(WebView view, String url) {
                if (game != view || !START.equals(url)) return;
                final long generation = pageGeneration;
                view.evaluateJavascript("typeof window.gameBack === 'function' && !document.getElementById('boot')", value -> {
                    if (view != game || generation != pageGeneration || dialog != null) return;
                    if (!"true".equals(value)) {
                        showFailure("CV04", "The game could not start. Update WebView and check WebGL support.");
                        return;
                    }
                    waitForScene(view, generation, true);
                });
            }

            @Override public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                if (view == game) {
                    releaseGame();
                    showFailure(detail.didCrash() ? "CV05" : "CV06",
                        "The graphics process stopped. Close other apps and retry from your last save.");
                }
                return true;
            }
        });
        bounds.addView(game);
        game.addJavascriptInterface(new Checkpoint(getFilesDir()), "CrownStorage");
        final WebView surface = game;
        surface.addJavascriptInterface(new Object() {
            @JavascriptInterface public void tick() {
                surface.post(() -> {
                    if (surface == game && surface.hasWindowFocus()) {
                        surface.performHapticFeedback(android.view.HapticFeedbackConstants.CLOCK_TICK);
                    }
                });
            }
        }, "CrownHaptics");
        game.loadUrl(START);
    }

    // Page completion can precede the GPU by several seconds on software renderers.
    // Poll the WebGL2 fence without blocking either the UI thread or the game loop.
    private void waitForScene(WebView view, long generation, boolean first) {
        if (view != game || generation != pageGeneration || isFinishing() || isDestroyed()) return;
        String probe = "(() => { const gl = renderer.getContext();"
            + "if (gl.isContextLost()) return -1;"
            + "if (!gl.fenceSync) { gl.finish(); return 1; }"
            + (first ? "window.cvStartupFence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();" : "")
            + "const fence = window.cvStartupFence; if (!fence) return -1;"
            + "const state = gl.clientWaitSync(fence, 0, 0);"
            + "if (state === gl.TIMEOUT_EXPIRED) return 0;"
            + "gl.deleteSync(fence); delete window.cvStartupFence;"
            + "return state === gl.WAIT_FAILED ? -1 : 1; })()";
        view.evaluateJavascript(probe, value -> {
            if (view != game || generation != pageGeneration || dialog != null) return;
            if ("0".equals(value)) {
                view.postOnAnimation(() -> waitForScene(view, generation, false));
            } else if ("1".equals(value)) {
                Log.i("Crownvale", "Startup GPU work complete");
                view.postVisualStateCallback(generation, new WebView.VisualStateCallback() {
                    @Override public void onComplete(long id) {
                        if (game == view && id == pageGeneration) enableAfterDraw(view, id);
                    }
                });
            } else {
                showFailure("CV04", "The game could not draw the scene. Update WebView and check WebGL support.");
            }
        });
    }

    private void enableAfterDraw(WebView view, long generation) {
        Runnable ready = () -> {
            if (game != view || generation != pageGeneration || blockThrough != Long.MAX_VALUE) return;
            blockThrough = android.os.SystemClock.uptimeMillis();
            getWindow().clearFlags(WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE);
            Log.i("Crownvale", "Startup frame ready");
        };
        if (Build.VERSION.SDK_INT >= 29 && view.isHardwareAccelerated()) {
            view.getViewTreeObserver().registerFrameCommitCallback(ready);
        } else {
            view.postOnAnimation(() -> view.postOnAnimation(ready));
        }
        view.invalidate();
    }

    @Override public boolean dispatchTouchEvent(android.view.MotionEvent event) {
        // Match the first down even for queued events or a drag spanning startup.
        if (game != null && event.getDownTime() <= blockThrough) {
            if (!reportedEarly && event.getActionMasked() == android.view.MotionEvent.ACTION_DOWN) {
                reportedEarly = true;
                Log.i("Crownvale", "Early gesture ignored");
            }
            return true;
        }
        return super.dispatchTouchEvent(event);
    }

    private void showFailure(String code, String suggestion) {
        if (isFinishing() || isDestroyed()) return;
        Log.e("Crownvale", code + " on API " + Build.VERSION.SDK_INT + " with WebView " + renderer);
        if (dialog != null) dialog.dismiss();
        dialog = new AlertDialog.Builder(this)
            .setTitle("Crownvale interrupted")
            .setMessage(suggestion + "\n\n" + code + "  /  Android API " + Build.VERSION.SDK_INT
                + "\nWebView " + renderer)
            .setCancelable(false)
            .setNegativeButton("Exit", (d, button) -> finish())
            .setPositiveButton("Retry", (d, button) -> recreate())
            .show();
    }

    private void releaseGame() {
        WebView old = game;
        game = null;
        if (old != null) {
            old.removeJavascriptInterface("CrownStorage");
            old.removeJavascriptInterface("CrownHaptics");
            bounds.removeView(old);
            old.destroy();
        }
    }

    private static boolean isLocal(Uri url) {
        return "https".equals(url.getScheme()) && HOST.equals(url.getAuthority());
    }

    private static String mime(String file) {
        String ext = file.substring(file.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
        switch (ext) {
            case "js": case "mjs": return "text/javascript";
            case "css": return "text/css";
            case "html": return "text/html";
            case "svg": return "image/svg+xml";
            case "webmanifest": return "application/manifest+json";
            case "woff2": return "font/woff2";
            default:
                String type = MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
                return type == null ? "application/octet-stream" : type;
        }
    }

    @Override public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (!focused) return;
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController bars = getWindow().getInsetsController();
            if (bars != null) {
                bars.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                bars.hide(WindowInsets.Type.systemBars());
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        }
    }

    @Override public void onBackPressed() {
        handleBack();
    }

    private void handleBack() {
        if (backPending || game == null || dialog != null || !resumed) return;
        if (blockThrough == Long.MAX_VALUE) {
            finish();
            return;
        }
        backPending = true;
        game.evaluateJavascript("typeof window.gameBack === 'function' && window.gameBack()", value -> {
            backPending = false;
            if ("true".equals(value) || isFinishing() || isDestroyed() || game == null || dialog != null || !resumed) return;
            game.evaluateJavascript(PAUSE, null);
            dialog = new AlertDialog.Builder(this)
                .setTitle("Leave Crownvale?")
                .setNegativeButton("Stay", null)
                .setPositiveButton("Exit", (d, button) -> finish())
                .create();
            dialog.setOnDismissListener(d -> {
                if (dialog != d) return;
                dialog = null;
                if (game != null && resumed && !isFinishing() && !isDestroyed()) {
                    game.evaluateJavascript(RESUME, null);
                }
            });
            dialog.show();
        });
    }

    @Override protected void onPause() {
        resumed = false;
        if (game != null) {
            game.evaluateJavascript(PAUSE, null);
            game.onPause();
        }
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        resumed = true;
        if (game != null) {
            game.onResume();
            if (dialog == null) game.evaluateJavascript(RESUME, null);
        }
    }

    @Override protected void onDestroy() {
        if (dialog != null) dialog.dismiss();
        releaseGame();
        super.onDestroy();
    }
}

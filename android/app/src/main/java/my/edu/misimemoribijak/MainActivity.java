package my.edu.misimemoribijak;

import android.os.Bundle;
import android.view.View;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // 1. Android 15 (targetSdk 35) Edge-to-Edge Safe-Area Protection:
        // Keeps top status bar, camera cutouts, and bottom gesture bar clear of game controls.
        View rootView = findViewById(android.R.id.content);
        if (rootView != null) {
            rootView.setBackgroundColor(0xFF5B21B6);
            ViewCompat.setOnApplyWindowInsetsListener(rootView, (view, windowInsets) -> {
                Insets bars = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                );
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsetsCompat.CONSUMED;
            });
        }

        // 2. Optimize Android WebView for kid-friendly offline gameplay:
        // Ensure smooth Web Audio resume and disable accidental pinch-zoom or overscroll glow.
        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            WebSettings settings = webView.getSettings();
            settings.setMediaPlaybackRequiresUserGesture(false);
            settings.setBuiltInZoomControls(false);
            settings.setDisplayZoomControls(false);
            settings.setSupportZoom(false);
            webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        }

        // 3. Hardware & Gesture Back Button Navigation:
        // Routes Back presses to in-game screen history instead of abruptly closing the app.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (getBridge() != null && getBridge().getWebView() != null) {
                    getBridge().getWebView().evaluateJavascript(
                        "(function(){ return typeof window.__handleAndroidBack === 'function' ? window.__handleAndroidBack() : false; })()",
                        result -> {
                            if (!"true".equals(result)) {
                                moveTaskToBack(false);
                            }
                        }
                    );
                } else {
                    moveTaskToBack(false);
                }
            }
        });
    }
}

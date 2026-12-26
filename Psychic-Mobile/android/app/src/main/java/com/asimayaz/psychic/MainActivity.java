package com.asimayaz.psychic;
import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;
import java.io.*;

public final class MainActivity extends Activity {
    private WebView view;
    private static final String PAGE = "https://psychic.invalid/index.html";
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout frame = new FrameLayout(this);
        frame.setBackgroundColor(0xff080e12);
        view = new WebView(this);
        view.setBackgroundColor(0xff080e12);
        frame.addView(view);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            frame.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets pad = insets.getInsets(WindowInsets.Type.systemBars() |
                        WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(pad.left, pad.top, pad.right, pad.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(frame);
        WebSettings s = view.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        view.setWebChromeClient(new WebChromeClient());
        view.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                return !PAGE.equals(req.getUrl().toString());
            }
        });
        if(Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::back);
        try (InputStream in = getAssets().open("index.html")) {
            ByteArrayOutputStream html = new ByteArrayOutputStream();
            byte[] buf = new byte[16384];
            int len;
            while ((len = in.read(buf)) != -1) html.write(buf, 0, len);
            view.loadDataWithBaseURL(PAGE, html.toString("UTF-8"), "text/html", "UTF-8", PAGE);
        } catch (IOException e) { throw new IllegalStateException(e); }
    }
    private void back() {
        view.evaluateJavascript("window.psychicBack && window.psychicBack()", result -> {
            if (!"true".equals(result)) finish();
        });
    }
    @Override public void onBackPressed() { back(); }
    @Override protected void onPause() {
        view.evaluateJavascript("document.dispatchEvent(new Event('psychicPause'))",null);
        view.onPause();
        super.onPause();
    }
    @Override protected void onResume() {super.onResume();view.onResume();}
    @Override protected void onDestroy() {view.destroy();super.onDestroy();}
}

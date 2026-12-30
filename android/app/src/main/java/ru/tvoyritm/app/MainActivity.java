package ru.tvoyritm.app;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import com.getcapacitor.BridgeActivity;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {
    private static volatile String pendingVkQuery = null;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        attachVkBridge();
        handleVkAuthIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        attachVkBridge();
        handleVkAuthIntent(intent);
    }

    @Override
    public void onResume() {
        super.onResume();
        attachVkBridge();
        if (pendingVkQuery != null && !pendingVkQuery.isEmpty()) {
            deliverVkQuery(pendingVkQuery);
        }
    }

    private void attachVkBridge() {
        if (getBridge() != null && getBridge().getWebView() != null) {
            try {
                getBridge().getWebView().addJavascriptInterface(new VkAuthJsBridge(), "AndroidVkAuth");
            } catch (Exception ignored) {
            }
        }
    }

    private void handleVkAuthIntent(Intent intent) {
        if (intent == null) return;
        Uri data = intent.getData();
        if (data == null) return;
        if (!"ru.tvoyritm.app".equals(data.getScheme())) return;
        if (!"auth".equals(data.getHost())) return;
        String query = data.getQuery();
        if (query == null || query.isEmpty()) return;

        pendingVkQuery = "?" + query;
        deliverVkQuery(pendingVkQuery);
    }

    private void deliverVkQuery(String queryWithPrefix) {
        if (queryWithPrefix == null || queryWithPrefix.isEmpty()) return;
        final String quotedQuery = JSONObject.quote(queryWithPrefix);
        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().post(() -> getBridge().getWebView().evaluateJavascript(
                "window.__VK_PENDING_QUERY__ = " + quotedQuery + ";"
                + "window.dispatchEvent(new CustomEvent('vkAuthCallback', { detail: " + quotedQuery + " }));",
                null
            ));
        }
    }

    public static class VkAuthJsBridge {
        @JavascriptInterface
        public String consumePendingVkQuery() {
            String q = pendingVkQuery;
            pendingVkQuery = null;
            return q != null ? q : "";
        }
    }
}

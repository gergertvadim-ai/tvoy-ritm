package ru.tvoyritm.app;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import com.getcapacitor.BridgeActivity;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {
    private static final String PREFS_NAME = "tvoy_ritm_vk_auth";
    private static final String KEY_PKCE = "pkce_payload";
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
                getBridge().getWebView().addJavascriptInterface(new VkAuthJsBridge(getApplicationContext()), "AndroidVkAuth");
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
        private final SharedPreferences prefs;

        VkAuthJsBridge(Context appContext) {
            this.prefs = appContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        }

        @JavascriptInterface
        public void savePkce(String json) {
            if (json == null || json.isEmpty()) {
                prefs.edit().remove(KEY_PKCE).commit();
                return;
            }
            prefs.edit().putString(KEY_PKCE, json).commit();
        }

        @JavascriptInterface
        public String consumePkce() {
            String value = prefs.getString(KEY_PKCE, "");
            if (value != null && !value.isEmpty()) {
                prefs.edit().remove(KEY_PKCE).commit();
                return value;
            }
            return "";
        }

        @JavascriptInterface
        public String consumePendingVkQuery() {
            String q = pendingVkQuery;
            pendingVkQuery = null;
            return q != null ? q : "";
        }
    }
}

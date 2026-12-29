package ru.tvoyritm.app;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        handleVkAuthIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleVkAuthIntent(intent);
    }

    private void handleVkAuthIntent(Intent intent) {
        if (intent == null) return;
        Uri data = intent.getData();
        if (data == null) return;
        if (!"ru.tvoyritm.app".equals(data.getScheme())) return;
        if (!"auth".equals(data.getHost())) return;
        String query = data.getQuery();
        if (query == null || query.isEmpty()) return;

        final String quotedQuery = JSONObject.quote("?" + query);
        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().post(() -> getBridge().getWebView().evaluateJavascript(
                "window.__VK_PENDING_QUERY__ = " + quotedQuery + ";"
                + "window.dispatchEvent(new CustomEvent('vkAuthCallback', { detail: " + quotedQuery + " }));",
                null
            ));
        }
    }
}

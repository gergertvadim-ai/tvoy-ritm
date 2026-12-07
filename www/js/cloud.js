(function () {
  const STORAGE_KEY = 'tvoy_ritm_state_v4';

  function getConfig() {
    const profile = window.RITM_PROFILE || {};
    const cloud = profile.cloud || {};
    const url = (cloud.supabaseUrl || '').replace(/\/+$/, '');
    const key = cloud.supabasePublishableKey || '';
    const token = cloud.syncToken || '';
    return {
      enabled: Boolean(url && key && token),
      url,
      key,
      token
    };
  }

  function headers(key) {
    return {
      'apikey': key,
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json'
    };
  }

  async function pullFromCloud() {
    const cfg = getConfig();
    if (!cfg.enabled) return { status: 'offline', reason: 'Не заданы URL, ключ или токен' };

    try {
      const endpoint = `${cfg.url}/rest/v1/ritm_saves?sync_token=eq.${encodeURIComponent(cfg.token)}&select=payload,updated_at`;
      const res = await fetch(endpoint, {
        method: 'GET',
        headers: headers(cfg.key)
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        return { status: 'error', code: res.status, message: errText || `HTTP ${res.status}` };
      }

      const rows = await res.json();
      if (!Array.isArray(rows) || rows.length === 0) {
        return { status: 'empty' };
      }

      return {
        status: 'ok',
        payload: rows[0].payload || {},
        updatedAt: rows[0].updated_at
      };
    } catch (err) {
      return { status: 'network_error', message: err.message || 'Ошибка сети' };
    }
  }

  async function pushToCloud(stateObj) {
    const cfg = getConfig();
    if (!cfg.enabled) return { status: 'offline', reason: 'Не заданы URL, ключ или токен' };

    try {
      const endpoint = `${cfg.url}/rest/v1/ritm_saves?on_conflict=sync_token`;
      const body = JSON.stringify({
        sync_token: cfg.token,
        payload: stateObj,
        updated_at: new Date().toISOString()
      });

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          ...headers(cfg.key),
          'Prefer': 'resolution=merge-duplicates,return=minimal'
        },
        body
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        return { status: 'error', code: res.status, message: errText || `HTTP ${res.status}` };
      }

      return { status: 'synced', at: new Date().toISOString() };
    } catch (err) {
      return { status: 'network_error', message: err.message || 'Ошибка сети' };
    }
  }

  window.RitmCloud = {
    STORAGE_KEY,
    getConfig,
    pullFromCloud,
    pushToCloud
  };
})();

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
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    };
  }

  async function pullFromCloud() {
    const cfg = getConfig();
    if (!cfg.enabled) return { status: 'offline' };

    try {
      const endpoint = `${cfg.url}/rest/v1/ritm_saves?sync_token=eq.${encodeURIComponent(cfg.token)}&select=payload,updated_at`;
      const res = await fetch(endpoint, {
        method: 'GET',
        headers: headers(cfg.key)
      });

      if (!res.ok) {
        return { status: 'error', code: res.status };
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
      return { status: 'network_error', message: err.message };
    }
  }

  async function pushToCloud(stateObj) {
    const cfg = getConfig();
    if (!cfg.enabled) return { status: 'offline' };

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
        return { status: 'error', code: res.status };
      }

      return { status: 'synced', at: new Date().toISOString() };
    } catch (err) {
      return { status: 'network_error', message: err.message };
    }
  }

  window.RitmCloud = {
    STORAGE_KEY,
    getConfig,
    pullFromCloud,
    pushToCloud
  };
})();

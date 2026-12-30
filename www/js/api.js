(function () {
  // Единый клиент собственного российского бэкенда «ТВОЙ РИТМ» (152-ФЗ)
  // Сохраняет обратную совместимость с STORAGE_KEY и полностью работает offline-first.
  const STORAGE_KEY = 'tvoy_ritm_state_v4';
  const SESSION_KEY = 'tvoy_ritm_auth_session_v1';
  const CONTENT_CACHE_KEY = 'tvoy_ritm_content_cache_v1';
  const SYNC_QUEUE_KEY = 'tvoy_ritm_sync_queue_v1';
  const PKCE_STATE_KEY = 'tvoy_ritm_vk_pkce_v1';

  const DEFAULT_CONFIG = {
    // Боевой HTTPS-адрес бэкенда на Amvera (Moscow-1, 152-ФЗ)
    apiBase: 'https://tvoy-ritm-api-vadim998877.msk1.amvera.tech',
    vkClientIdWeb: '55005299',
    vkClientIdAndroid: '55005298',
    vkRedirectUri: 'https://tvoy-ritm-api-vadim998877.msk1.amvera.tech/auth/vk',
    legal: {
      privacyUrl: 'https://gergertvadim-ai.github.io/tvoy-ritm/legal/privacy.html',
      termsUrl: 'https://gergertvadim-ai.github.io/tvoy-ritm/legal/terms.html',
      medicalUrl: 'https://gergertvadim-ai.github.io/tvoy-ritm/legal/medical.html'
    },
    tariffs: [
      { id: 'monthly_299', title: 'Месяц PRO', priceRub: 299, periodLabel: 'в месяц (~10 ₽/день)', badge: null },
      { id: 'yearly_1490', title: 'Год PRO', priceRub: 1490, periodLabel: 'в год (~124 ₽/мес)', badge: 'Хит · Выгода 58%' },
      { id: 'lifetime', title: 'Навсегда', priceRub: 3490, periodLabel: 'один раз', badge: 'Спеццена запуска' }
    ]
  };

  function getApiBase() {
    const runtimeCfg = window.RITM_CONFIG || {};
    return String(runtimeCfg.apiBase || DEFAULT_CONFIG.apiBase || '').replace(/\/+$/, '');
  }

  function isConfigured() {
    return Boolean(getApiBase());
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveSession(session) {
    try {
      if (!session) {
        localStorage.removeItem(SESSION_KEY);
      } else {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      }
    } catch (_) {}
  }

  function getCachedContent() {
    try {
      const raw = localStorage.getItem(CONTENT_CACHE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveCachedContent(pack) {
    if (!pack) return;
    try {
      localStorage.setItem(CONTENT_CACHE_KEY, JSON.stringify(pack));
    } catch (_) {}
  }

  function getSyncQueue() {
    try {
      const raw = localStorage.getItem(SYNC_QUEUE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveSyncQueue(items) {
    try {
      localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(items));
    } catch (_) {}
  }

  function enqueueWorkoutSync(payload) {
    const queue = getSyncQueue();
    queue.push({ ...payload, queuedAt: new Date().toISOString() });
    saveSyncQueue(queue);
    return queue.length;
  }

  async function apiFetch(path, opts = {}, retryOn401 = true) {
    const base = getApiBase();
    if (!base) {
      return { ok: false, offline: true, status: 0, error: 'api_not_configured' };
    }
    const session = getSession();
    const headers = {
      'Content-Type': 'application/json',
      ...(opts.headers || {})
    };
    if (session && session.accessToken && !opts.skipAuth) {
      headers.Authorization = `Bearer ${session.accessToken}`;
    }

    try {
      const res = await fetch(`${base}${path}`, {
        method: opts.method || 'GET',
        headers,
        body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined
      });

      if (res.status === 401 && retryOn401 && session && session.refreshToken && !opts.skipAuth) {
        const refreshed = await refreshTokens();
        if (refreshed.ok) {
          return apiFetch(path, opts, false);
        }
      }

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        return {
          ok: false,
          status: res.status,
          error: (data && data.error) || `http_${res.status}`,
          message: (data && data.message) || `Ошибка сервера (${res.status})`,
          data
        };
      }
      return { ok: true, status: res.status, data };
    } catch (err) {
      return {
        ok: false,
        offline: true,
        status: 0,
        error: 'network_error',
        message: (err && err.message) || 'Нет подключения к сети'
      };
    }
  }

  async function refreshTokens() {
    const session = getSession();
    if (!session || !session.refreshToken) return { ok: false };
    const res = await apiFetch(
      '/api/v1/auth/refresh',
      {
        method: 'POST',
        body: { refreshToken: session.refreshToken },
        skipAuth: true
      },
      false
    );
    if (res.ok && res.data && res.data.accessToken) {
      saveSession({
        ...session,
        accessToken: res.data.accessToken,
        refreshToken: res.data.refreshToken || session.refreshToken,
        expiresInSec: res.data.expiresInSec
      });
      return { ok: true };
    }
    return { ok: false };
  }

  // PKCE helper для VK ID OAuth 2.1 (https://id.vk.ru)
  function randomUrlSafe(len = 48) {
    const bytes = new Uint8Array(len);
    crypto.getRandomValues(bytes);
    return btoa(String.fromCharCode(...bytes))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  }

  async function sha256Base64Url(text) {
    const data = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', data);
    const bytes = new Uint8Array(digest);
    return btoa(String.fromCharCode(...bytes))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  }

  let lastHandledVkCode = null;

  async function startVkIdLogin(consents) {
    const cfg = { ...DEFAULT_CONFIG, ...(window.RITM_CONFIG || {}) };
    const codeVerifier = randomUrlSafe(48);
    const codeChallenge = await sha256Base64Url(codeVerifier);
    const state = randomUrlSafe(24);
    try {
      const serialized = JSON.stringify({
        codeVerifier,
        state,
        redirectUri: cfg.vkRedirectUri,
        consents: consents || null,
        createdAt: Date.now()
      });
      if (window.AndroidVkAuth && typeof window.AndroidVkAuth.savePkce === 'function') {
        try { window.AndroidVkAuth.savePkce(serialized); } catch (_) {}
      }
      localStorage.setItem(PKCE_STATE_KEY, serialized);
      sessionStorage.setItem(PKCE_STATE_KEY, serialized);
    } catch (_) {}

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: cfg.vkClientIdWeb,
      redirect_uri: cfg.vkRedirectUri,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
      state,
      scope: 'vkid.personal_info email'
    });
    window.location.href = `https://id.vk.ru/authorize?${params.toString()}`;
  }

  async function completeVkIdCallbackIfPresent(consents, customSearch) {
    let rawSearch = typeof customSearch === 'string' && customSearch
      ? customSearch
      : (window.__VK_PENDING_QUERY__ || window.location.search || '');
    if (window.__VK_PENDING_QUERY__) {
      try { delete window.__VK_PENDING_QUERY__; } catch (_) { window.__VK_PENDING_QUERY__ = null; }
    }
    // На Android WebView забираем код напрямую из нативного буфера MainActivity,
    // чтобы не зависеть от тайминга evaluateJavascript при возврате из браузера.
    if ((!rawSearch || rawSearch.indexOf('code=') === -1 && rawSearch.indexOf('error=') === -1)
        && window.AndroidVkAuth && typeof window.AndroidVkAuth.consumePendingVkQuery === 'function') {
      try {
        const nativeQuery = String(window.AndroidVkAuth.consumePendingVkQuery() || '');
        if (nativeQuery) rawSearch = nativeQuery;
      } catch (_) {}
    }
    const params = new URLSearchParams(rawSearch.startsWith('?') ? rawSearch.slice(1) : rawSearch);
    const vkError = params.get('error');
    const code = params.get('code');
    const deviceId = params.get('device_id') || '';
    const state = params.get('state') || '';
    if (vkError && !code) {
      return { ok: false, error: vkError, message: `VK ID вернул ошибку: ${vkError}` };
    }
    if (!code) return null;
    if (lastHandledVkCode && code === lastHandledVkCode) return null;
    lastHandledVkCode = code;

    let pkce = null;
    try {
      let rawPkce = '';
      if (window.AndroidVkAuth && typeof window.AndroidVkAuth.consumePkce === 'function') {
        try { rawPkce = String(window.AndroidVkAuth.consumePkce() || ''); } catch (_) {}
      }
      if (!rawPkce) {
        rawPkce = localStorage.getItem(PKCE_STATE_KEY) || sessionStorage.getItem(PKCE_STATE_KEY) || '';
      }
      pkce = rawPkce ? JSON.parse(rawPkce) : null;
      localStorage.removeItem(PKCE_STATE_KEY);
      sessionStorage.removeItem(PKCE_STATE_KEY);
    } catch (_) {}

    if (!pkce) {
      return { ok: false, error: 'pkce_missing', message: 'Не найден временный ключ сессии VK ID. Нажмите «Войти через VK ID» ещё раз.' };
    }
    if (pkce.state && state && pkce.state !== state) {
      return { ok: false, error: 'pkce_state_mismatch', message: 'Не совпала проверка безопасности VK ID (state). Попробуйте войти ещё раз.' };
    }

    const effectiveConsents = consents || (pkce && pkce.consents) || undefined;
    const res = await apiFetch(
      '/api/v1/auth/vkid/exchange',
      {
        method: 'POST',
        skipAuth: true,
        body: {
          code,
          codeVerifier: pkce.codeVerifier,
          deviceId,
          redirectUri: pkce.redirectUri || DEFAULT_CONFIG.vkRedirectUri,
          consents: effectiveConsents
        }
      },
      false
    );

    if (res.ok && res.data && res.data.accessToken) {
      saveSession({
        accessToken: res.data.accessToken,
        refreshToken: res.data.refreshToken,
        provider: 'vkid'
      });
      // Очищаем ?code=... из адресной строки
      try {
        window.history.replaceState({}, document.title, window.location.pathname);
      } catch (_) {}
    }
    return res;
  }

  async function loginWithEmail(email, password) {
    const res = await apiFetch(
      '/api/v1/auth/login',
      { method: 'POST', skipAuth: true, body: { email, password } },
      false
    );
    if (res.ok && res.data && res.data.accessToken) {
      saveSession({
        accessToken: res.data.accessToken,
        refreshToken: res.data.refreshToken,
        provider: 'email'
      });
    }
    return res;
  }

  async function registerWithEmail(email, password, displayName, consents) {
    const res = await apiFetch(
      '/api/v1/auth/register',
      {
        method: 'POST',
        skipAuth: true,
        body: { email, password, displayName, consents }
      },
      false
    );
    if (res.ok && res.data && res.data.accessToken) {
      saveSession({
        accessToken: res.data.accessToken,
        refreshToken: res.data.refreshToken,
        provider: 'email'
      });
    }
    return res;
  }

  async function logout() {
    const session = getSession();
    if (session && session.refreshToken && isConfigured()) {
      await apiFetch(
        '/api/v1/auth/logout',
        { method: 'POST', skipAuth: true, body: { refreshToken: session.refreshToken } },
        false
      ).catch(() => {});
    }
    saveSession(null);
  }

  async function bootstrap() {
    const cached = getCachedContent();
    const version = cached && cached.version ? Number(cached.version) : 0;
    const res = await apiFetch(`/api/v1/bootstrap?contentVersion=${version}`);
    if (res.ok && res.data && res.data.contentPack) {
      saveCachedContent(res.data.contentPack);
    }
    return res;
  }

  async function saveOnboarding(payload) {
    return apiFetch('/api/v1/account/onboarding', { method: 'POST', body: payload });
  }

  async function patchProfile(payload) {
    return apiFetch('/api/v1/account/profile', { method: 'PATCH', body: payload });
  }

  async function completeWorkout(payload) {
    const res = await apiFetch('/api/v1/workouts/complete', { method: 'POST', body: payload });
    if (!res.ok && res.offline) {
      enqueueWorkoutSync(payload);
    }
    return res;
  }

  async function flushSyncQueue() {
    if (!isConfigured() || !getSession()) return { sent: 0 };
    const queue = getSyncQueue();
    if (queue.length === 0) return { sent: 0 };
    const remaining = [];
    let sent = 0;
    for (const item of queue) {
      const res = await apiFetch('/api/v1/workouts/complete', { method: 'POST', body: item });
      if (res.ok) {
        sent += 1;
      } else if (res.offline || res.status >= 500) {
        remaining.push(item);
      }
    }
    saveSyncQueue(remaining);
    return { sent, pending: remaining.length };
  }

  async function exportAccount() {
    return apiFetch('/api/v1/account/export');
  }

  function clearLocalCaches() {
    try {
      localStorage.removeItem(CONTENT_CACHE_KEY);
      localStorage.removeItem(SYNC_QUEUE_KEY);
    } catch (_) {}
  }

  async function deleteAccount() {
    const res = await apiFetch('/api/v1/account', { method: 'DELETE' });
    if (res.ok) {
      saveSession(null);
      clearLocalCaches();
    }
    return res;
  }

  async function migrateLocal(history, measurements) {
    const workouts = (Array.isArray(history) ? history : []).map((w) => ({
      clientUuid: w.clientUuid || (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : '00000000-0000-4000-8000-' + String(Date.now()).padStart(12, '0').slice(-12)),
      date: w.date || new Date().toISOString().slice(0, 10),
      hour: typeof w.hour === 'number' ? w.hour : 12,
      title: String(w.title || 'Тренировка').slice(0, 160),
      stage: Number(w.stage) >= 1 && Number(w.stage) <= 3 ? Number(w.stage) : 1,
      level: String(w.level || 'Опытный').slice(0, 40),
      durationMin: Number(w.durationMin) || 30,
      kcal: Number(w.kcal) || 0,
      plannedKcal: w.plannedKcal !== undefined ? Number(w.plannedKcal) : undefined,
      skippedCount: Number(w.skippedCount) || 0,
      skippedNames: Array.isArray(w.skippedNames) ? w.skippedNames.slice(0, 20) : []
    }));
    const meas = (Array.isArray(measurements) ? measurements : []).map((m) => ({
      date: m.date || new Date().toISOString().slice(0, 10),
      weight: m.weight ? Number(m.weight) : null,
      waist: m.waist ? Number(m.waist) : null,
      chest: m.chest ? Number(m.chest) : null,
      hips: m.hips ? Number(m.hips) : null
    }));
    if (!workouts.length && !meas.length) return { ok: true, skipped: true };
    return apiFetch('/api/v1/workouts/migrate', { method: 'POST', body: { workouts, measurements: meas } });
  }

  async function getAnalytics() {
    return apiFetch('/api/v1/analytics');
  }

  async function getBillingStatus() {
    return apiFetch('/api/v1/billing/status');
  }

  async function createYooKassaPayment(productId, returnUrl) {
    const body = { productId };
    if (returnUrl) body.returnUrl = returnUrl;
    return apiFetch('/api/v1/billing/yookassa/create', { method: 'POST', body });
  }

  window.RitmApi = {
    STORAGE_KEY,
    DEFAULT_CONFIG,
    getApiBase,
    isConfigured,
    getSession,
    saveSession,
    getCachedContent,
    getSyncQueue,
    flushSyncQueue,
    clearLocalCaches,
    startVkIdLogin,
    completeVkIdCallbackIfPresent,
    loginWithEmail,
    registerWithEmail,
    logout,
    bootstrap,
    saveOnboarding,
    patchProfile,
    completeWorkout,
    migrateLocal,
    getAnalytics,
    exportAccount,
    deleteAccount,
    getBillingStatus,
    createYooKassaPayment
  };
})();

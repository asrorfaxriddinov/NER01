import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants     from 'expo-constants';

const BASE_URL          = Constants.expoConfig?.extra?.apiBaseUrl;
const CONTRACT_BASE_URL = Constants.expoConfig?.extra?.apiContractBaseUrl;

const resolveUrl = (endpoint) =>
  endpoint.startsWith('/api/') ? CONTRACT_BASE_URL : BASE_URL;

let _navigateToLogin = null;
export const setNavigateToLogin = (fn) => { _navigateToLogin = fn; };

let isRefreshing = false;
let refreshQueue = [];
let _autoRefreshTimer = null;

const processQueue = (error, token = null) => {
  refreshQueue.forEach(({ resolve, reject }) =>
    error ? reject(error) : resolve(token)
  );
  refreshQueue = [];
};

// ─── Timerni to'xtatish ───────────────────────────────────────────────────────
export const stopAutoRefresh = () => {
  if (_autoRefreshTimer) {
    clearInterval(_autoRefreshTimer);
    _autoRefreshTimer = null;
    console.log("DEBUG ⏱: Auto refresh to'xtatildi"); // ✅ double quote
  }
};

// ─── Tokenlarni yangilash ─────────────────────────────────────────────────────
export const refreshTokens = async () => {
  const refresh = await AsyncStorage.getItem('refresh_token');
  if (!refresh) throw { status: 401, message: 'Refresh token topilmadi' };

  try {
    const res = await fetch(`${BASE_URL}/user/update_refresh`, {
      method:  'PUT',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ refresh: refresh, newrefresh: refresh }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw { status: res.status, message: data.error || 'Refresh failed' };
    }

    const newAccess  = data.access_token  || data.access;
    const newRefresh = data.refresh_token || data.refresh;

    await AsyncStorage.multiSet([
      ['access_token',  newAccess],
      ['refresh_token', newRefresh || refresh],
    ]);

    console.log('DEBUG ✅: Tokenlar yangilandi');
    return newAccess;
  } catch (e) {
    throw e.status ? e : { status: 500, message: e.message };
  }
};

// ─── Avtomatik Refresh ────────────────────────────────────────────────────────
export const startAutoRefresh = () => {
  if (_autoRefreshTimer) return;

  _autoRefreshTimer = setInterval(async () => {
    try {
      await refreshTokens();
    } catch (e) {
      console.log("DEBUG ⚠️: Auto-refresh xatosi:", e.message);
      if (e.status === 401 || e.status === 400) {
        stopAutoRefresh();
        await AsyncStorage.multiRemove(['access_token', 'refresh_token']);
        _navigateToLogin?.();
      }
    }
  }, 13 * 60 * 1000);

  console.log('DEBUG ⏱: Auto refresh yoqildi');
};

export const refreshOnAppStart = async () => {
  try {
    const refresh = await AsyncStorage.getItem('refresh_token');
    if (refresh) await refreshTokens();
  } catch (e) {
    if (e.status === 401 || e.status === 400) {
      await AsyncStorage.multiRemove(['access_token', 'refresh_token']);
      _navigateToLogin?.();
    }
  }
};

// ─── Asosiy apiRequest ────────────────────────────────────────────────────────
const apiRequest = async (endpoint, options = {}) => {
  const access = await AsyncStorage.getItem('access_token');
  const config = {
    ...options,
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${access}`,
      ...(options.headers || {}),
    },
  };

  const baseUrl = resolveUrl(endpoint);
  let res;
  try {
    res = await fetch(`${baseUrl}${endpoint}`, config);
  } catch (err) {
    // ✅ Backtick ishlatildi — apostrof muammosi yo'q
    throw new Error(`Internet yo'q. Server: ${baseUrl}`);
  }

  if (res.status === 401) {
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        refreshQueue.push({ resolve, reject });
      }).then(newToken => {
        config.headers['Authorization'] = `Bearer ${newToken}`;
        return fetch(`${baseUrl}${endpoint}`, config).then(parseResponse);
      });
    }

    isRefreshing = true;
    try {
      const newToken = await refreshTokens();
      processQueue(null, newToken);
      config.headers['Authorization'] = `Bearer ${newToken}`;
      const retryRes = await fetch(`${baseUrl}${endpoint}`, config);
      return parseResponse(retryRes);
    } catch (err) {
      processQueue(err);
      if (err.status === 401 || err.status === 400) {
        stopAutoRefresh();
        await AsyncStorage.multiRemove(['access_token', 'refresh_token']);
        _navigateToLogin?.();
      }
      throw new Error('Sessiya tugadi. Qayta kiring');
    } finally {
      isRefreshing = false;
    }
  }

  return parseResponse(res);
};

const parseResponse = async (res) => {
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = text; }
  if (!res.ok) throw { status: res.status, message: data?.error || data?.message || 'Xato' };
  return data;
};

export const apiGet    = (e)    => apiRequest(e, { method: 'GET' });
export const apiPost   = (e, b) => apiRequest(e, { method: 'POST',   body: JSON.stringify(b) });
export const apiPut    = (e, b) => apiRequest(e, { method: 'PUT',    body: JSON.stringify(b) });
export const apiDelete = (e)    => apiRequest(e, { method: 'DELETE' });
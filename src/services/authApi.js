import Constants from 'expo-constants';

const BASE_URL = Constants.expoConfig?.extra?.apiBaseUrl;

// ─── Universal POST ───────────────────────────────────────────────────────────
const request = async (endpoint, body) => {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    });

    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = text; }

    if (!res.ok) {
      throw new Error(
        typeof data === 'string' ? data :
        data?.message ?? data?.error ?? 'Serverda xatolik'
      );
    }
    return data;
  } catch (err) {
    if (err.message === 'Network request failed') {
      throw new Error('Server bilan aloqa yo\'q. Internetni tekshiring');
    }
    throw err;
  }
};

// ─── Universal GET ────────────────────────────────────────────────────────────
const getReq = async (endpoint) => {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method:  'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = text; }

    if (!res.ok) {
      throw new Error(
        typeof data === 'string' ? data :
        data?.message ?? data?.error ?? 'Serverda xatolik'
      );
    }
    return data;
  } catch (err) {
    if (err.message === 'Network request failed') {
      throw new Error('Server bilan aloqa yo\'q. Internetni tekshiring');
    }
    throw err;
  }
};

// ─── Endpoints ────────────────────────────────────────────────────────────────

/** Ro'yxatdan o'tish — POST /user/register */
export const registerUser = (payload) =>
  request('/user/register', payload);

/** Emailni tasdiqlash — GET /user/confirm/{email}/{code} */
export const confirmEmail = (email, code) =>
  getReq(`/user/confirm/${encodeURIComponent(email)}/${code}`);

/** Kirish — POST /user/login */
export const loginUser = (payload) =>
  request('/user/login', payload);

/** Parolni tiklash: emailga kod yuborish — GET /user/reset_password/{email} */
export const sendResetCode = (email) =>
  getReq(`/user/reset_password/${encodeURIComponent(email)}`);

/** Yangi parolni tasdiqlash — POST /user/confirmation_password */
export const confirmNewPassword = (payload) =>
  request('/user/confirmation_password', payload);
// payload: { code: number, email: string, new_password: string }
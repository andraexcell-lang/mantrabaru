import { cookies } from 'next/headers';
import crypto from 'node:crypto';
import { getDb, saveDb, hashPassword, now } from './db.js';

const PROD = process.env.NODE_ENV === 'production';
export const SESSION_COOKIE = PROD ? '__Secure-authjs.session-token' : 'authjs.session-token';
export const CSRF_COOKIE = PROD ? '__Host-authjs.csrf-token' : 'authjs.csrf-token';
export const CALLBACK_COOKIE = PROD ? '__Secure-authjs.callback-url' : 'authjs.callback-url';

function token() {
  return crypto.randomBytes(32).toString('base64url');
}

export function csrfToken() {
  return crypto.randomBytes(16).toString('hex');
}

export async function createSession(userId) {
  const db = getDb();
  const t = token();
  db.sessions[t] = { userId, at: now(), exp: Date.now() + 1000 * 60 * 60 * 24 * 30 };
  saveDb();
  const c = await cookies();
  c.set(SESSION_COOKIE, t, { httpOnly: true, sameSite: 'lax', secure: PROD, path: '/', maxAge: 60 * 60 * 24 * 30 });
  c.set(CSRF_COOKIE, csrfToken() + '|' + csrfToken(), { httpOnly: true, sameSite: 'lax', secure: PROD, path: '/' });
  return t;
}

export async function destroySession() {
  const c = await cookies();
  const t = c.get(SESSION_COOKIE)?.value;
  if (t) {
    const db = getDb();
    delete db.sessions[t];
    saveDb();
  }
  c.delete(SESSION_COOKIE);
  c.delete(CALLBACK_COOKIE);
}

export async function getSession() {
  const c = await cookies();
  const t = c.get(SESSION_COOKIE)?.value;
  if (!t) return null;
  const db = getDb();
  const s = db.sessions[t];
  if (!s || s.exp < Date.now()) return null;
  const user = db.users.find((u) => u.id === s.userId);
  if (!user) return null;
  return { user, token: t };
}

export async function getCurrentUser() {
  const s = await getSession();
  return s ? s.user : null;
}

export function sanitizeUser(u) {
  if (!u) return null;
  const { password, ...rest } = u;
  return rest;
}

// Verifikasi kredensial + Turnstile (token wajib, seperti Cloudflare Turnstile di situs asli)
export function verifyCredentials(email, password, turnstile) {
  if (!turnstile || String(turnstile).length < 8) {
    return { ok: false, error: 'Verifikasi keamanan (Turnstile) belum selesai.', code: 'turnstile' };
  }
  const db = getDb();
  const user = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase().trim());
  if (!user) return { ok: false, error: 'Email atau kata sandi salah.', code: 'credentials' };
  if (hashPassword(password) !== user.password) return { ok: false, error: 'Email atau kata sandi salah.', code: 'credentials' };
  return { ok: true, user };
}

export function verifyApiKey(headerValue) {
  const raw = String(headerValue || '').replace(/^Bearer\s+/i, '').trim();
  if (!raw.startsWith('mtr_')) return null;
  const db = getDb();
  const key = db.apiKeys.find((k) => k.kunci === raw);
  if (!key) return null;
  key.terakhir = now();
  saveDb();
  return db.users.find((u) => u.id === key.userId) || null;
}
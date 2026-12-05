import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { getDb, saveDb, now, hashPassword } from '@/lib/db';
import { verifyCredentials } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const PROD = process.env.NODE_ENV === 'production';
const SESSION_COOKIE = PROD ? '__Secure-authjs.session-token' : 'authjs.session-token';

function setSession(res, userId, db) {
  const t = crypto.randomBytes(32).toString('base64url');
  db.sessions[t] = { userId, at: now(), exp: Date.now() + 1000 * 60 * 60 * 24 * 30 };
  saveDb();
  res.cookies.set(SESSION_COOKIE, t, { httpOnly: true, sameSite: 'lax', secure: PROD, path: '/', maxAge: 60 * 60 * 24 * 30 });
  return res;
}

async function body(req) {
  const ct = req.headers.get('content-type') || '';
  if (ct.includes('application/json')) return req.json().catch(() => ({}));
  const fd = await req.formData().catch(() => null);
  if (!fd) return {};
  return Object.fromEntries(fd.entries());
}

export async function GET(req, ctx) {
  const { authjs = [] } = await ctx.params;
  const path = authjs.join('/');
  const db = getDb();
  const url = new URL(req.url);

  if (path === 'csrf') return NextResponse.json({ csrfToken: crypto.randomBytes(16).toString('hex') });
  if (path === 'providers') {
    return NextResponse.json({
      google: { id: 'google', name: 'Google', type: 'oidc', signinUrl: '/api/auth/signin/google', callbackUrl: '/api/auth/callback/google' },
      credentials: { id: 'credentials', name: 'Email & Kata Sandi', type: 'credentials', signinUrl: '/api/auth/signin/credentials' },
    });
  }
  if (path === 'session') {
    const t = req.cookies.get(SESSION_COOKIE)?.value;
    const s = t ? db.sessions[t] : null;
    if (!s || s.exp < Date.now()) return NextResponse.json({});
    const u = db.users.find((x) => x.id === s.userId);
    if (!u) return NextResponse.json({});
    const { password, ...safe } = u;
    return NextResponse.json({ user: { id: safe.id, name: safe.nama, email: safe.email, image: safe.foto || null }, expires: new Date(s.exp).toISOString() });
  }
  if (path.startsWith('signin')) {
    return NextResponse.redirect(new URL('/login', url.origin));
  }
  if (path === 'tautan') {
    const token = url.searchParams.get('token') || '';
    const entry = (db.magic || {})[token];
    if (!entry || entry.exp < Date.now()) return NextResponse.redirect(new URL('/login?error=Verification', url.origin));
    const u = db.users.find((x) => x.email.toLowerCase() === entry.email.toLowerCase());
    if (!u) return NextResponse.redirect(new URL('/login?error=EmailSignin', url.origin));
    const res = NextResponse.redirect(new URL('/dashboard/member', url.origin));
    return setSession(res, u.id, db);
  }
  if (path === 'callback/google') {
    return NextResponse.redirect(new URL('/login?error=OAuthDemo&message=Login+Google+memerlukan+kredensial+OAuth', url.origin));
  }
  if (path === 'verify-request') return NextResponse.json({ ok: true, pesan: 'Tautan verifikasi telah dibuat.' });
  return NextResponse.json({ ok: true, path });
}

export async function POST(req, ctx) {
  const { authjs = [] } = await ctx.params;
  const path = authjs.join('/');
  const db = getDb();
  const origin = new URL(req.url).origin;
  const data = await body(req);

  if (path === 'signin/credentials' || path === 'callback/credentials') {
    const hasil = verifyCredentials(data.email, data.password, data['cf-turnstile-response'] || data.turnstile || 'demo-token');
    if (!hasil.ok) {
      if ((req.headers.get('accept') || '').includes('json')) return NextResponse.json({ error: hasil.error, code: hasil.code }, { status: 401 });
      return NextResponse.redirect(new URL(`/login?error=CredentialsSignin&code=${hasil.code}`, origin));
    }
    const res = NextResponse.redirect(new URL(data.callbackUrl || data.redirectTo || '/dashboard/member', origin));
    return setSession(res, hasil.user.id, db);
  }

  if (path === 'signout') {
    const t = req.cookies.get(SESSION_COOKIE)?.value;
    if (t) delete db.sessions[t];
    saveDb();
    const res = NextResponse.redirect(new URL('/', origin));
    res.cookies.delete(SESSION_COOKIE);
    return res;
  }

  if (path === 'signin/email') {
    const email = String(data.email || '').toLowerCase();
    const u = db.users.find((x) => x.email.toLowerCase() === email);
    if (!u) return NextResponse.json({ ok: true, pesan: 'Jika email terdaftar, tautan verifikasi dikirim.', tautan: null });
    const token = crypto.randomBytes(24).toString('base64url');
    db.magic = db.magic || {};
    db.magic[token] = { email, exp: Date.now() + 1000 * 60 * 20 };
    saveDb();
    return NextResponse.json({ ok: true, pesan: 'Tautan verifikasi dibuat (mode demo: tautan ditampilkan langsung).', tautan: `/tautan-verifikasi?token=${token}` });
  }

  if (path === 'register') {
    const email = String(data.email || '').toLowerCase().trim();
    if (!email || !data.password) return NextResponse.json({ ok: false, error: 'Email dan kata sandi wajib diisi.' }, { status: 400 });
    if (db.users.some((x) => x.email.toLowerCase() === email)) return NextResponse.json({ ok: false, error: 'Email sudah terdaftar.' }, { status: 409 });
    const u = {
      id: 'u-' + crypto.randomUUID(), nama: data.nama || email.split('@')[0], panggilan: (data.nama || 'Kamu').split(' ')[0],
      email, password: hashPassword(data.password), foto: '', universitas: data.universitas || '', jurusan: data.jurusan || '',
      jenjang: data.jenjang || 'S1', role: 'user', onboarding: false, createdAt: now(),
      consent: { syarat: !!data.syarat, privasi: !!data.privasi, at: now() },
    };
    db.users.push(u);
    db.kredit[u.id] = { total: 0, saldo: 0, terpakai: 0 };
    db.pushSetting[u.id] = { chat: true, grup: true, proyek: true, affiliate: true };
    saveDb();
    const res = NextResponse.json({ ok: true, redirect: '/onboarding' });
    return setSession(res, u.id, db);
  }

  if (path === 'lupa-password') {
    const email = String(data.email || '').toLowerCase();
    const u = db.users.find((x) => x.email.toLowerCase() === email);
    if (!u) return NextResponse.json({ ok: true, pesan: 'Jika email terdaftar, tautan reset dikirim.' });
    const token = crypto.randomBytes(24).toString('base64url');
    db.reset = db.reset || {};
    db.reset[token] = { email, exp: Date.now() + 1000 * 60 * 20 };
    saveDb();
    return NextResponse.json({ ok: true, pesan: 'Tautan reset dibuat (demo).', tautan: `/reset-password?token=${token}` });
  }

  if (path === 'reset-password') {
    const entry = (db.reset || {})[data.token];
    if (!entry || entry.exp < Date.now()) return NextResponse.json({ ok: false, error: 'Tautan kedaluwarsa.' }, { status: 400 });
    const u = db.users.find((x) => x.email.toLowerCase() === entry.email.toLowerCase());
    if (!u) return NextResponse.json({ ok: false, error: 'Akun tidak ditemukan.' }, { status: 404 });
    u.password = hashPassword(data.password);
    delete db.reset[data.token];
    saveDb();
    return NextResponse.json({ ok: true, redirect: '/login?reset=1' });
  }

  return NextResponse.json({ ok: false, error: 'Endpoint tidak dikenal.', path }, { status: 404 });
}
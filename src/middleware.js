import { NextResponse } from 'next/server';

const PROD = process.env.NODE_ENV === 'production';
const SESSION_COOKIE = PROD ? '__Secure-authjs.session-token' : 'authjs.session-token';

// Proteksi area terautentikasi: /dashboard/** dan /onboarding
export function middleware(req) {
  const token = req.cookies.get(SESSION_COOKIE)?.value || req.cookies.get('__Host-authjs.session-token')?.value;
  if (token) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = '/login';
  url.searchParams.set('callbackUrl', req.nextUrl.pathname + (req.nextUrl.search || ''));
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/dashboard/:path*', '/onboarding'],
};
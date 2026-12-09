/** @type {import('next').NextConfig} */
// Document Server ONLYOFFICE milik replika sendiri (Mode Word). Alamatnya bisa
// diatur lewat OO_DOCSERVER_URL; bawaannya kontainer Docker di port 8080.
const oo = (process.env.OO_DOCSERVER_URL || 'http://localhost:8080').replace(/\/+$/, '');
const ooWs = oo.replace(/^http/i, 'ws');

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://connect.facebook.net https://analytics.tiktok.com ${oo}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' https://challenges.cloudflare.com https://www.facebook.com https://analytics.tiktok.com ${oo} ${ooWs}`,
  `frame-src 'self' https://challenges.cloudflare.com https://docs.mantrariset.com ${oo}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  experimental: { serverActions: { bodySizeLimit: '25mb' } },
  // PERSIS LIVE: metadata (title/meta) ditulis di dalam <head>, bukan di-streaming
  // ke akhir <body> (semua 204 capture live punya <title> di <head>).
  // Next 15 menyajikan metadata secara streaming (ke akhir <body>) untuk route
  // DINAMIS pada UA non-bot. Opsi resmi `htmlLimitedBots` (RegExp) menentukan UA
  // yang diperlakukan sebagai "HTML-limited bot": untuk UA yang cocok, metadata
  // dirender bersama shell (di <head>) dan placeholder postpone tidak dikirim.
  // Kita pakai regex cocok-semua agar SELURUH request identik dengan live.
  htmlLimitedBots: /.*/,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
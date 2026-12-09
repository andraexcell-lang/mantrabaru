import './globals.css';
import './live-font.css';
import './live-kustom.css';
import Toaster from '@/components/Toaster';
import AksiGlobal from '@/components/AksiGlobal';

export const metadata = {
  title: { default: 'Mantra Riset — Dari skripsi sampai artikel jurnal — lebih cepat, kredibel, sesuai standar akademik.', template: '%s | Mantra Riset' },
  description: 'Platform AI berbahasa Indonesia untuk menyusun skripsi (S1), tesis (S2), disertasi (S3), dan artikel jurnal SINTA/Scopus. Referensi nyata, verifikasi sitasi, cek plagiasi, dan 25+ alat riset.',
  applicationName: 'Mantra Riset',
  manifest: '/manifest.webmanifest',
  
  keywords: ['skripsi', 'tesis', 'disertasi', 'artikel jurnal', 'SINTA', 'Scopus', 'AI akademik', 'Turnitin'],
  openGraph: {
    title: 'Mantra Riset — AI Penelitian Akademik',
    description: 'Susun naskah akademik per sub-bab dengan referensi nyata dan verifikasi sitasi.',
    type: 'website', locale: 'id_ID',
  },
};

// PERSIS LIVE: nilai `mantra-tema` = "gelap" | "terang" | "sistem"; default (kosong) = TERANG.
const TEMA_SCRIPT = `(function(){try{var t=localStorage.getItem("mantra-tema");var g=t==="gelap"||(t==="sistem"&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(g)document.documentElement.classList.add("dark")}catch(e){}})();`;

const PIXEL = `(function(){
try{
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','1121882863702549');fbq('track','PageView');
}catch(e){}
try{var t=document.createElement('script');t.async=!0;t.src='https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=DAL4973C77U70STH9H90&lib=ttq';document.head.appendChild(t);window.ttq=window.ttq||{track:function(){}}}catch(e){}
})();`;

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#2563EB' };

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="__variable_3ccf5d" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TEMA_SCRIPT }} />
        <script id="meta-pixel" dangerouslySetInnerHTML={{ __html: PIXEL }} />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="min-h-dvh bg-surface font-sans">
        {/* PERSIS LIVE: <noscript> pixel Meta tepat setelah pembuka <body> */}
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="1" width="1" style={{ display: 'none' }} alt="" src="https://www.facebook.com/tr?id=1121882863702549&ev=PageView&noscript=1" />
        </noscript>
        {children}
        <AksiGlobal />
        <Toaster />
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}`,
          }}
        />
      </body>
    </html>
  );
}

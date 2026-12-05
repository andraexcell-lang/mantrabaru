import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    name: 'Mantra Riset',
    short_name: 'Mantra',
    description: 'Platform AI untuk skripsi, tesis, disertasi, dan artikel jurnal.',
    start_url: '/dashboard/member',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#F8FAFC',
    theme_color: '#2563EB',
    lang: 'id',
    categories: ['education', 'productivity'],
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcuts: [
      { name: 'Grup Diskusi', url: '/buka/grup', description: 'Buka grup diskusi' },
      { name: 'Proyek Saya', url: '/buka/proyek', description: 'Buka proyek penelitian' },
      { name: 'Affiliate', url: '/buka/affiliate', description: 'Buka dashboard affiliate' },
      { name: 'Jurnal', url: '/buka/jurnal', description: 'Cari artikel jurnal' },
      { name: 'Bagikan', url: '/buka/bagikan', description: 'Bagikan aplikasi' },
    ],
    share_target: {
      action: '/buka/bagikan',
      method: 'GET',
      params: { title: 'title', text: 'text', url: 'url' },
    },
  }, { headers: { 'Content-Type': 'application/manifest+json' } });
}
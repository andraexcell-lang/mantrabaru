/*
 * SERVICE WORKER Mantra Riset (PWA, 25 Okt 2026). Sengaja KECIL dan TAK MENYIMPAN data pengguna.
 *
 * Yang dikerjakan:
 *   1. Halaman offline — hanya /offline.html dan satu ikon yang disimpan. Navigasi tetap selalu ke jaringan;
 *      halaman cadangan baru dipakai bila jaringan benar-benar gagal.
 *   2. Notifikasi push (Web Push) — menampilkan notifikasi dan membuka percakapan yang tepat saat diketuk.
 *
 * Yang SENGAJA TIDAK dikerjakan:
 *   - Menyimpan halaman yang butuh login, jawaban API, atau server action. HP bisa dipinjam/dipakai bergantian;
 *     naskah dan chat tak boleh tertinggal di cache, dan data basi lebih berbahaya daripada "tidak ada koneksi".
 *   - Menyentuh /api/* sama sekali (termasuk /api/auth — alur login Google tak boleh dicampuri).
 *
 * Ganti VERSI bila daftar PRASIMPAN berubah — cache lama dibuang saat aktivasi.
 */
const VERSI = "mantra-sw-v3";
const HALAMAN_OFFLINE = "/offline.html";
const PRASIMPAN = [HALAMAN_OFFLINE, "/pwa/ikon-192.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSI)
      .then((c) => c.addAll(PRASIMPAN))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((nama) => Promise.all(nama.filter((n) => n !== VERSI).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  // Hanya NAVIGASI halaman (bukan aset, API, RSC, atau server action) yang diberi cadangan offline.
  if (req.method !== "GET" || req.mode !== "navigate") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  event.respondWith(
    fetch(req).catch(() => caches.match(HALAMAN_OFFLINE).then((r) => r || Response.error())),
  );
});

/** Hanya jalur di situs ini yang boleh dibuka dari notifikasi (bukan URL luar kiriman siapa pun). */
function jalurAman(nilai) {
  if (typeof nilai !== "string" || !nilai.startsWith("/") || nilai.startsWith("//")) return "/dashboard";
  try {
    const u = new URL(nilai, self.location.origin);
    return u.origin === self.location.origin ? u.pathname + u.search + u.hash : "/dashboard";
  } catch {
    return "/dashboard";
  }
}

self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { isi: event.data ? event.data.text() : "" }; }
  const judul = typeof data.judul === "string" && data.judul ? data.judul.slice(0, 120) : "Mantra Riset";
  const opsi = {
    body: typeof data.isi === "string" ? data.isi.slice(0, 300) : "",
    icon: "/pwa/ikon-192.png",
    badge: "/pwa/lencana-96.png",
    tag: typeof data.tag === "string" ? data.tag.slice(0, 64) : undefined,
    renotify: !!data.tag,
    data: { url: jalurAman(data.url) },
  };
  // Pesanan yang wajib ditangani (Cek Turnitin, 30 Nov 2026): tetap di layar sampai disentuh + getar.
  if (data.tetap === true) {
    opsi.requireInteraction = true;
    opsi.vibrate = [300, 150, 300, 150, 300];
  }
  // Service worker tak bisa memutar audio — alarm suara ("cek-turnitin") diteruskan ke jendela Mantra yang sedang terbuka;
  // halaman itulah yang memutarnya (components/cek-plagiasi/pengingat-pesanan). Tak ada jendela = hanya bunyi bawaan perangkat.
  const keJendela = typeof data.suara === "string"
    ? self.clients.matchAll({ type: "window", includeUncontrolled: true })
      .then((daftar) => daftar.forEach((c) => c.postMessage({ jenis: "push-suara", suara: data.suara, kunci: typeof data.kunci === "string" ? data.kunci : null })))
      .catch(() => {})
    : Promise.resolve();
  // Titik lencana di ikon aplikasi (bila didukung) — dihapus/diganti angka saat aplikasi dibuka (pwa/nav-bawah).
  const lencana = self.navigator && typeof self.navigator.setAppBadge === "function"
    ? self.navigator.setAppBadge().catch(() => {})
    : Promise.resolve();
  event.waitUntil(Promise.all([self.registration.showNotification(judul, opsi), lencana, keJendela]));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const tujuan = new URL(jalurAman(event.notification.data && event.notification.data.url), self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((daftar) => {
      // Jendela Mantra yang sudah terbuka dipakai ulang (pindah ke percakapan), bukan membuka tab baru.
      for (const c of daftar) {
        if (new URL(c.url).origin === self.location.origin && "focus" in c) {
          return c.focus().then((f) => (f && "navigate" in f ? f.navigate(tujuan) : f));
        }
      }
      return self.clients.openWindow(tujuan);
    }),
  );
});

/**
 * Browser kadang memperbarui langganan push sendiri (kunci berganti / kedaluwarsa). Langganan baru didaftarkan
 * ulang ke server — permintaan same-origin membawa cookie sesi, jadi hanya berhasil bila pengguna masih masuk.
 */
self.addEventListener("pushsubscriptionchange", (event) => {
  event.waitUntil((async () => {
    try {
      const r = await fetch("/api/push/kunci", { credentials: "same-origin" });
      const { kunci } = await r.json();
      if (!kunci) return;
      const pad = "=".repeat((4 - (kunci.length % 4)) % 4);
      const biner = atob((kunci + pad).replace(/-/g, "+").replace(/_/g, "/"));
      const appKey = Uint8Array.from(biner, (ch) => ch.charCodeAt(0));
      const sub = await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: appKey });
      await fetch("/api/push/langganan", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sub.toJSON()),
      });
    } catch {
      /* pengguna akan diminta mengaktifkan ulang dari halaman Grup Diskusi */
    }
  })());
});

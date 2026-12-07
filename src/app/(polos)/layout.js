/**
 * Route group "polos" — halaman yang di live TIDAK memakai chrome pemasaran
 * (SiteNav + <main class="flex-1"> + SiteFooter + WhatsAppBubble), misalnya
 * /coba, /coba/skripsi, /asisten, /reset-password, /word-addin.
 *
 * Layout ini sengaja tidak membungkus apa pun supaya markup halaman (hasil
 * rekaman live) tampil apa adanya.
 */
export default function PolosLayout({ children }) {
  return <>{children}</>;
}
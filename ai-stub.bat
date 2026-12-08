@echo off
chcp 65001 >nul
setlocal
title Mantra Riset - Stub AI Lokal (uji tanpa internet)
cd /d "%~dp0"

echo ==================================================
echo    STUB AI LOKAL  -  server OpenAI-compatible
echo    Untuk mencoba mesin AI replika TANPA kunci API.
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js TIDAK ditemukan. Install dari https://nodejs.org
  pause
  exit /b 1
)

echo [i] Stub akan aktif di  http://127.0.0.1:8787/v1   (model: stub-akademik)
echo.
echo     Langkah memakainya di replika:
echo       1) Jalankan "jalankan.bat" (server http://localhost:3000) di jendela lain.
echo       2) Masuk sebagai admin, buka:  Dashboard ^> Mesin AI
echo          (/dashboard/admin/ai)
echo       3) Penyedia = "Kustom (server OpenAI-compatible lain)"
echo          Base URL  = http://127.0.0.1:8787/v1
echo          Nama model = stub-akademik
echo          Centang "Aktifkan AI", klik "Uji sambungan", lalu "Simpan pengaturan AI".
echo       4) Buka Studio sebuah proyek, klik tombol "Generate AI (stream)".
echo.
echo     Catatan: stub ini jawabannya contoh (bukan AI sungguhan).
echo     Untuk AI sungguhan pakai Ollama lokal atau kunci OpenAI/Groq/Gemini.
echo     Biarkan jendela ini terbuka. Ctrl+C untuk berhenti.
echo.

node scripts\_ai-stub.mjs

echo.
echo [i] Stub berhenti.
pause

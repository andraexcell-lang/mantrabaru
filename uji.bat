@echo off
chcp 65001 >nul
setlocal
title Mantra Riset - Uji Otomatis
cd /d "%~dp0"

echo ==================================================
echo    UJI OTOMATIS  (server harus sedang berjalan)
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js TIDAK ditemukan. Install dari https://nodejs.org
  pause
  exit /b 1
)

echo [..] Cek server di http://localhost:3000 ...
powershell -NoProfile -Command "try { Invoke-WebRequest -Uri 'http://localhost:3000/api/health' -UseBasicParsing -TimeoutSec 5 | Out-Null; exit 0 } catch { exit 1 }"
if errorlevel 1 (
  echo [X] Server TIDAK berjalan. Jalankan dulu "jalankan.bat", lalu ulangi.
  pause
  exit /b 1
)
echo [OK] Server aktif.
echo.

echo ### Uji asap (rute + API) ###
call node scripts\smoke.mjs
echo.
echo ### Uji jalur tulis API ###
call node scripts\smoke-api.mjs
echo.
echo ### Validasi artefak DOCX/PPTX ###
call node scripts\cek-artefak.mjs
echo.
echo ### Konsistensi impor ###
call node scripts\cek-impor.mjs
call node scripts\cek-impor-lib.mjs
echo.
echo ### Uji buat skripsi gratis (/coba) dengan judul contoh ###
call node scripts\uji-coba-skripsi.mjs
echo.
echo ### Uji akun admin (bebas langganan ^& bebas kredit) ###
call node scripts\uji-admin.mjs
echo.
echo ### Uji panel admin replika (admin 200 / member redirect) ###
call node scripts\uji-panel-admin.mjs
echo.
echo ### Audit jalur (rute vs capture vs tautan) ###
call node scripts\cek-jalur.mjs
echo.
echo ### Klik NYATA semua tombol halaman publik (36/36) ###
call node scripts\uji-publik-klik.mjs
echo.
echo ==================================================
echo    CATATAN: uji di atas MEMBUAT proyek/kredit uji.
echo    Sebelum "cek-halaman", jalankan:
echo      node scripts\bersih-uji.mjs
echo      node scripts\set-kredit.mjs dedibusro5@gmail.com 5
echo      lalu restart server (matikan :3000, "npm run start")
echo ==================================================
echo    Selesai. Periksa baris "GAGAL" bila ada.
echo ==================================================
pause

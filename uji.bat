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
echo ==================================================
echo    Selesai. Periksa baris "GAGAL" bila ada.
echo ==================================================
pause

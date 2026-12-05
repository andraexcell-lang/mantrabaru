@echo off
chcp 65001 >nul
setlocal
title Mantra Riset - Mode Pengembangan
cd /d "%~dp0"

echo ==================================================
echo    MANTRA RISET  -  Mode Development (hot reload)
echo    Setiap perubahan file langsung tampil di browser.
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js TIDAK ditemukan. Install dari https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules\next\" (
  echo [..] Memasang dependensi npm install ...
  call npm install
  if errorlevel 1 (
    echo [X] Gagal memasang dependensi.
    pause
    exit /b 1
  )
)

echo [..] Menyalakan server dev di  http://localhost:3000
echo      (Tutup jendela ini atau Ctrl+C untuk berhenti)
echo.
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 9; Start-Process 'http://localhost:3000'"

call npm run dev

echo.
pause

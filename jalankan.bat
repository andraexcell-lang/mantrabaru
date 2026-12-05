@echo off
chcp 65001 >nul
setlocal
title Mantra Riset - Server
cd /d "%~dp0"

echo ==================================================
echo    MANTRA RISET  -  Replika mantrariset.com
echo    Cukup klik dua kali file ini untuk menjalankan.
echo ==================================================
echo.

REM ---------- 1) Cek Node.js ----------
where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js TIDAK ditemukan.
  echo     Install dulu "Node.js LTS" dari https://nodejs.org
  echo     - pilih versi LTS, klik Next sampai selesai
  echo     - lalu jalankan file ini lagi.
  echo.
  pause
  exit /b 1
)
for /f "delims=" %%v in ('node -v') do set "NODEV=%%v"
echo [OK] Node.js %NODEV% terdeteksi.

REM ---------- 2) Install dependensi bila belum ada ----------
if not exist "node_modules\next\" (
  echo [..] Pertama kali dijalankan: memasang dependensi npm install ...
  echo      Proses ini butuh beberapa menit dan butuh internet.
  call npm install
  if errorlevel 1 (
    echo [X] Gagal memasang dependensi. Periksa koneksi internet lalu coba lagi.
    pause
    exit /b 1
  )
) else (
  echo [OK] Dependensi sudah terpasang.
)

REM ---------- 3) Build produksi bila belum ada ----------
if not exist ".next\BUILD_ID" (
  echo [..] Menyiapkan aplikasi npm run build ... mohon tunggu.
  call npm run build
  if errorlevel 1 (
    echo [X] Build gagal. Lihat pesan di atas.
    pause
    exit /b 1
  )
) else (
  echo [OK] Aplikasi sudah siap - build tersedia.
)

REM ---------- 4) Peringatan bila port 3000 sudah terpakai ----------
netstat -ano | findstr ":3000 " | findstr "LISTENING" >nul
if not errorlevel 1 (
  echo.
  echo [!] Port 3000 sedang dipakai proses lain.
  echo     Aplikasi mungkin gagal start. Tutup server lama, atau lihat README
  echo     untuk mengganti port.
)

REM ---------- 5) Buka browser otomatis setelah server siap ----------
echo.
echo [..] Menyalakan server di  http://localhost:3000
echo      Browser akan terbuka otomatis. Biarkan jendela ini terbuka.
echo      Untuk MENGHENTIKAN server: tutup jendela ini atau tekan Ctrl+C.
echo.
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 7; Start-Process 'http://localhost:3000'"

call npm run start

echo.
echo [i] Server berhenti.
pause

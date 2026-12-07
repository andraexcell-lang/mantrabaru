@echo off
chcp 65001 >nul
title Rekam Aktivitas Live - mantrariset.com
cd /d "%~dp0"
echo ==================================================
echo   PEREKAM AKTIVITAS LIVE mantrariset.com
echo ==================================================
echo   Browser Edge akan terbuka. Silakan:
echo     1. LOGIN ke mantrariset.com (Turnstile manual)
echo     2. Tunjukkan SEMUA fitur dashboard yang Anda mau
echo     3. Tutup jendela Edge bila selesai
echo.
echo   Hasil rekaman: docs\live-capture\aktivitas\
echo ==================================================
echo.
node scripts\rekam-aktivitas-live.mjs %*
echo.
pause
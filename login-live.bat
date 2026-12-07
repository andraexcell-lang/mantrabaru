@echo off
chcp 65001 >nul
cd /d %~dp0
echo ============================================================
echo  LOGIN LIVE mantrariset.com  (dedibusro5@gmail.com)
echo  - Edge terbuka dengan profil BERSIH (Turnstile lolos sendiri)
echo  - Tunggu sampai muncul "BERHASIL", jendela menutup otomatis
echo  - Cookie disimpan ke .data\live-cookies.json
echo ============================================================
echo.
node scripts\login-live.mjs
echo.
pause
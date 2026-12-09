@echo off
REM ============================================================
REM  Push replika -> https://github.com/andraexcell-lang/mantrabaru
REM  Jaringan ke GitHub sering reset / 408. Skrip ini mengirim
REM  commit SATU PER SATU (dari yang paling lama) supaya paketnya
REM  kecil dan bisa diulang otomatis sampai berhasil.
REM ============================================================
setlocal enabledelayedexpansion
cd /d "%~dp0"

echo === Ambil status terakhir dari GitHub ===
git fetch origin
if errorlevel 1 echo [!] fetch gagal (lanjut saja; git akan coba lagi saat push)

echo === Daftar commit yang BELUM terkirim ===
git rev-list --reverse origin/main..main > "%TEMP%\mr_pending.txt"
for /f %%C in (%TEMP%\mr_pending.txt) do echo   %%C

:chain
REM Kirim satu per satu (urutan lama -> baru) sebagai refs/heads/main
for /f %%C in (%TEMP%\mr_pending.txt) do (
  call :kirim %%C
  if errorlevel 1 goto gagal
)

echo.
echo === Terakhir: git push origin main (sisa apa pun) ===
call :coba git push origin main
if errorlevel 1 goto gagal
echo.
echo [OK] Semua commit sudah terkirim ke https://github.com/andraexcell-lang/mantrabaru
goto end

:kirim
set SHA=%1
echo.
echo --- kirim !SHA! ---
call :coba git push origin !SHA!:refs/heads/main
exit /b %errorlevel%

:coba
set /a N=0
:ulang
set /a N+=1
%*
if %errorlevel%==0 exit /b 0
if !N! GEQ 30 exit /b 1
echo [!] gagal (percobaan !N!/30). Tunggu 15 detik lalu ulang...
ping -n 16 127.0.0.1 >nul
goto ulang

:gagal
echo.
echo [X] Masih gagal setelah banyak percobaan. Jaringan/DNS ke github.com kemungkinan diblokir.
echo     Jalankan lagi push.bat nanti; commit lokal tetap aman dan akan dilanjutkan dari yang belum terkirim.
goto end

:end
pause

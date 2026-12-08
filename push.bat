@echo off
REM Push replika ke GitHub dengan percobaan ulang (jaringan sering reset).
cd /d "%~dp0"
set /a N=0
:loop
set /a N+=1
echo.
echo === Percobaan %N% : git push origin main ===
git push origin main
if %errorlevel%==0 (
  echo.
  echo [OK] Push berhasil ke https://github.com/andraexcell-lang/mantrabaru
  goto end
)
echo.
echo [!] Push gagal (jaringan/DNS). Menunggu 20 detik lalu coba lagi... (Ctrl+C untuk berhenti)
ping -n 21 127.0.0.1 >nul
goto loop
:end
pause

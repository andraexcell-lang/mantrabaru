@echo off
chcp 65001 >nul
setlocal
title Mantra Riset - Reset Data Demo
cd /d "%~dp0"

echo ==================================================
echo    Reset data demo  (file .data\db.json)
echo ==================================================
echo.
echo Data demo berisi akun, proyek, kredit, pesan, dsb.
echo Setelah direset, semuanya kembali ke kondisi awal
echo (termasuk akun dedibusro5@gmail.com / 321penelitianku).
echo.
set /p YAKIN="Lanjut reset? (Y/N): "
if /i not "%YAKIN%"=="Y" (
  echo Dibatalkan.
  pause
  exit /b 0
)

if exist ".data\db.json" (
  del /q ".data\db.json"
  echo [OK] Data demo berhasil direset.
  echo      Jalankan ulang "jalankan.bat" untuk memuat data segar.
) else (
  echo [i] Tidak ada data demo untuk dihapus. Sudah bersih.
)
echo.
pause

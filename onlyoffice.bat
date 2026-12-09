@echo off
REM ============================================================
REM  ONLYOFFICE Document Server untuk replika Mantra Riset
REM  (Mode Word /studio/<id>/word memakai editor ONLYOFFICE asli)
REM  Jalankan sekali:  onlyoffice.bat
REM  Syarat: Docker Desktop sudah jalan.
REM ============================================================
setlocal enabledelayedexpansion
cd /d "%~dp0"
set RAHASIA=.data\oo-jwt-secret.txt
set ENVFILE=.data\oo-env.txt

echo [1/5] Menyiapkan folder .data ...
if not exist ".data" mkdir ".data"

if not exist "%RAHASIA%" (
  echo [2/5] Membuat rahasia JWT baru ...
  node -e "const c=require('crypto');require('fs').writeFileSync('.data/oo-jwt-secret.txt',c.randomBytes(32).toString('hex'))"
) else (
  echo [2/5] Rahasia JWT sudah ada: %RAHASIA%
)

echo [3/5] Menulis env-file kontainer ...
(for /f %%S in (%RAHASIA%) do (
  echo JWT_ENABLED=true
  echo JWT_SECRET=%%S
  echo ALLOW_PRIVATE_IP_ADDRESS=true
)) > "%ENVFILE%"
type "%ENVFILE%"

echo [4/5] Menyiapkan kontainer onlyoffice (port 8080) ...
docker image inspect onlyoffice/documentserver >nul 2>&1
if errorlevel 1 (
  echo       mengunduh image onlyoffice/documentserver ^(sekitar 3 GB^) ...
  docker pull onlyoffice/documentserver
)
docker rm -f onlyoffice >nul 2>&1
docker run -d --name onlyoffice -p 8080:80 --env-file "%ENVFILE%" --restart unless-stopped onlyoffice/documentserver >nul
if errorlevel 1 (
  echo GAGAL menjalankan kontainer. Pastikan Docker Desktop hidup.
  exit /b 1
)

echo [5/5] Menunggu server siap (bisa 1-2 menit) ...
set OK=
for /l %%I in (1,1,30) do (
  if not defined OK (
    for /f %%H in ('curl -s http://localhost:8080/healthcheck') do set H=%%H
    if "!H!"=="true" ( set OK=1 ) else ( ping -n 6 127.0.0.1 >nul )
  )
)
if defined OK ( echo       Document Server SIAP: http://localhost:8080/healthcheck = true ) else ( echo       Belum siap; cek: docker logs onlyoffice )
echo Selesai. Sekarang jalankan:  npm run build  ^&  npm run start
endlocal

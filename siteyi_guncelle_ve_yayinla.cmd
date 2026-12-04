@echo off
setlocal
chcp 65001 >nul
title PRO FOOTBALL 3D - Otomatik Site Guncelleme ve Yayinlama

cd /d "%~dp0"

echo ====================================================================
echo   PRO FOOTBALL 3D - OTOMATIK SITE YAYINLAYICI
echo ====================================================================
echo.
echo Klasordeki degisiklikler inceleniyor, sitedeki Yenilikler paneli
echo guncelleniyor ve GitHub uzerinden Vercel'e gonderiliyor...
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi! Lutfen Node.js kurun.
  pause
  exit /b 1
)

where git >nul 2>nul
if errorlevel 1 (
  echo [HATA] Git bulunamadi! Lutfen Git kurun.
  pause
  exit /b 1
)

node "%~dp0scripts\auto-deploy.js" %*
if errorlevel 1 (
  echo.
  echo [HATA] Islem tamamlanamadi. Yukaridaki hata mesajini kontrol edin.
  if /I not "%~1"=="--no-pause" pause
  exit /b 1
)

echo.
echo Rapor dosyasi olusturuldu: %~dp0SON_GUNCELLEME_RAPORU.txt
if /I not "%~1"=="--no-pause" pause
exit /b 0

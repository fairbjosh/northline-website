@echo off
title Northline Facility Services - Dev Server
cd /d "%~dp0"
echo ============================================
echo  Northline Facility Services - Local Setup
echo ============================================
echo.
echo [1/2] Installing dependencies...
echo This may take 1-3 minutes on a first run.
echo.
call npm install
if errorlevel 1 (
  echo.
  echo *** Install failed. Press any key to close. ***
  pause
  exit /b 1
)
echo.
echo [2/2] Starting development server...
echo Vite will open the site automatically in your default browser.
echo Press Ctrl+C in this window when you want to stop the server.
echo.
call npm run dev -- --open
pause

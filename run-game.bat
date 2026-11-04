@echo off
setlocal

cd /d "%~dp0"
if errorlevel 1 goto :error

where node.exe >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is required. Install it from https://nodejs.org/
    goto :error
)

where npm.cmd >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm was not found in PATH.
    goto :error
)

if not exist "node_modules\.bin\vite.cmd" (
    echo [INFO] Installing dependencies...
    call npm.cmd ci
    if errorlevel 1 goto :error
)

echo [INFO] Starting Lumina. The game will open in your browser.
echo [INFO] Press Ctrl+C in this window to stop the game server.
call npm.cmd run dev -- --open /game.html
if errorlevel 1 goto :error
exit /b 0

:error
echo [ERROR] Could not start Lumina.
pause
exit /b 1

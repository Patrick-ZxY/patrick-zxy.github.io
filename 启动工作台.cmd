@echo off
cd /d "%~dp0"
echo Open http://127.0.0.1:4173/studio in your browser.
node scripts/server.mjs
pause

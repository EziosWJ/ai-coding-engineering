@echo off
cd /d "%~dp0"
where node >nul 2>&1
if not errorlevel 1 (
  node scripts\serve.mjs
) else (
  echo Open http://127.0.0.1:4317/
  py -3 -m http.server 4317 --bind 127.0.0.1 --directory dist
)
pause

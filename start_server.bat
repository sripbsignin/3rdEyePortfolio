@echo off
echo Starting 3rd Eye Photography Portfolio Website...
echo.
echo The website will open in your default browser at: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server when you're done.
echo.
cd /d "%~dp0"
python -m http.server 8000

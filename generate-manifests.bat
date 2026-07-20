@echo off
echo Generating image manifests...
echo.
powershell -ExecutionPolicy Bypass -File "%~dp0generate-manifests.ps1"
echo.
pause

@echo off
title 3rd Eye Photography - Image Watcher
echo.
echo  3rd Eye Photography - Image Manifest Watcher
echo  ================================================
echo  Keep this window open while using IIS.
echo  Drop images into any images\category\ folder and
echo  the gallery will update automatically on refresh.
echo.
cd /d "%~dp0"
node watch.js
pause

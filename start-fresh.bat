@echo off
echo Stopping any running Expo processes...
taskkill /f /im node.exe >nul 2>&1
echo Clearing Expo cache and starting fresh...
npx expo start --clear
pause





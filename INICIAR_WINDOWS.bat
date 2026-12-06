@echo off
cd /d "%~dp0SRC"
where node >nul 2>&1 || (echo Instale Node.js 22 ou superior. & pause & exit /b 1)
call npm install || (pause & exit /b 1)
call npx expo install --fix || (pause & exit /b 1)
call npm test || (pause & exit /b 1)
call npx expo start --tunnel
pause

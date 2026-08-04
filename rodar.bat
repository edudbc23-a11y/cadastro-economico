@echo off
setlocal
cd /d "%~dp0"
echo Instalando e conferindo dependencias...
call npm install
if errorlevel 1 (
  echo.
  echo Nao foi possivel instalar as dependencias.
  pause
  exit /b 1
)
echo.
echo Iniciando o prototipo em http://localhost:4200
call npm start
pause

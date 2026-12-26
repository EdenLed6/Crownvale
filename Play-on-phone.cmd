@echo off
setlocal
cd /d "%~dp0"
set "runtime=%ProgramFiles%\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1216-1161-0_26.1216.1161.0_x64__3k8sg7r9htsxt\dependencies\node\bin\node.exe"
if not exist "%runtime%" set "runtime=node.exe"
if "%~1"=="--check" (
  "%runtime%" --check tools\serve.cjs
  exit /b
)
echo Crownvale - Share the game over your private Wi-Fi
echo Only game files will be served. Close this window to stop.
echo On your phone open the LAN address shown below in Safari or Chrome.
"%runtime%" tools\serve.cjs --phone
pause

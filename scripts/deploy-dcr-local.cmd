@REM scripts/deploy-dcr-local.cmd
@echo off
setlocal EnableExtensions

REM Baut das Angular-Frontend lokal, packt nur den Browser-Build und startet das Server-Deployment.
REM Voraussetzung: OpenSSH-Client, scp, ssh, tar, Node/npm und Git sind lokal verfuegbar.
REM Wichtig: npm ist unter Windows eine CMD-Datei und muss in Batch-Scripten mit CALL gestartet werden.

set "SCRIPT_DIR=%~dp0"
set "PROJECT_DIR=%SCRIPT_DIR%.."
set "BUILD_DIR=%PROJECT_DIR%\dist\design-code-repeat-studio\browser"
set "ARCHIVE=%TEMP%\dcr-frontend.tar.gz"
REM Rechnerabhaengiger SSH-Key. Optional einmalig pro Rechner setzen:
REM   setx DCR_SSH_KEY "%USERPROFILE%\.ssh\id_ed25519"
REM Ohne gesetzte Variable wird der Windows-Standard-Key id_ed25519 verwendet.
if not defined DCR_SSH_KEY set "DCR_SSH_KEY=%USERPROFILE%\.ssh\id_ed25519"
set "SSH_KEY=%DCR_SSH_KEY%"
set "SERVER_USER=ben"
set "SERVER_HOST=159.195.54.12"
set "SERVER_ARCHIVE=/tmp/dcr-frontend.tar.gz"
set "SERVER_DEPLOY=/usr/local/bin/deploy-dcr-frontend"

cd /d "%PROJECT_DIR%" || exit /b 1

if not exist "%SSH_KEY%" (
  echo.
  echo [DCR][FEHLER] SSH-Key wurde nicht gefunden: %SSH_KEY%
  echo [DCR][HINWEIS] Setze optional DCR_SSH_KEY auf den passenden privaten Key.
  exit /b 1
)

echo.
echo [DCR] SSH-Key: %SSH_KEY%

echo.
echo [DCR] Git aktualisieren...
git pull --ff-only || exit /b 1

echo.
echo [DCR] Dependencies installieren...
call npm ci || exit /b 1

echo.
echo [DCR] Production-Build erstellen...
call npm run build:production || exit /b 1

if not exist "%BUILD_DIR%\index.html" (
  echo.
  echo [DCR][FEHLER] Build-Output wurde nicht gefunden: %BUILD_DIR%\index.html
  exit /b 1
)

if exist "%ARCHIVE%" del /f /q "%ARCHIVE%"

echo.
echo [DCR] Build-Archiv erstellen...
REM Shop-Downloads werden auf dem Server separat gepflegt.
tar --exclude="./assets/downloads" -czf "%ARCHIVE%" -C "%BUILD_DIR%" . || exit /b 1

echo.
echo [DCR] Build-Archiv auf den Server hochladen...
scp -i "%SSH_KEY%" "%ARCHIVE%" %SERVER_USER%@%SERVER_HOST%:%SERVER_ARCHIVE% || exit /b 1

echo.
echo [DCR] Server-Deployment starten...
ssh -t -i "%SSH_KEY%" %SERVER_USER%@%SERVER_HOST% "sudo %SERVER_DEPLOY% %SERVER_ARCHIVE%" || exit /b 1

if exist "%ARCHIVE%" del /f /q "%ARCHIVE%"

echo.
echo [DCR] Deployment abgeschlossen: https://design-code-repeat.de
endlocal

@echo off
setlocal
title Ombra
cd /d "%~dp0"
set "PROG=%~dp0programma"
if exist "%PROG%\Ombra.exe" if exist "%PROG%\resources\app\boot.js" goto avvia

echo.
echo  Prima volta: preparo il programma in questa cartella.
echo  Ci vuole qualche minuto, non chiudere la finestra.
echo.
set "SRC="
for %%D in ("%USERPROFILE%\OneDrive\Desktop\Ombra" "%USERPROFILE%\OneDrive\Desktop\Ombra\Ombra" "%USERPROFILE%\Desktop\Ombra" "%USERPROFILE%\Desktop\Ombra\Ombra" "C:\Giochi\Ombra") do if not defined SRC if exist "%%~D\Ombra.exe" set "SRC=%%~D"
if not defined SRC goto scarica
echo  Copio il programma da "%SRC%"
robocopy "%SRC%" "%PROG%" /E /XD "%SRC%\resources\app" /R:2 /W:2 /NFL /NDL /NJH /NJS /NP
if errorlevel 8 goto errore
goto collega

:scarica
echo  Non trovo Ombra sul Desktop: scarico il motore, circa 160 MB.
set "ZIP=%TEMP%\ombra-motore.zip"
curl.exe -L --fail -o "%ZIP%" "https://github.com/electron/electron/releases/download/v45.8.3/electron-v45.8.3-win32-x64.zip"
if errorlevel 1 goto errore
certutil -hashfile "%ZIP%" SHA256 | findstr /i "ecd177071a451c969516cc945187ea1c9dcd5c95804c852081e8d36a994c7600" >nul
if errorlevel 1 goto errore
if not exist "%PROG%" mkdir "%PROG%"
tar.exe -xf "%ZIP%" -C "%PROG%"
if errorlevel 1 goto errore
del "%ZIP%"
if exist "%PROG%\resources\default_app.asar" del "%PROG%\resources\default_app.asar"
if exist "%PROG%\electron.exe" ren "%PROG%\electron.exe" Ombra.exe

:collega
if not exist "%PROG%\resources\app" mklink /J "%PROG%\resources\app" "%~dp0app"
if not exist "%PROG%\resources\app\boot.js" goto errore

:avvia
start "" "%PROG%\Ombra.exe"
exit /b 0

:errore
echo.
echo  Qualcosa non ha funzionato. Fai uno screenshot di questa finestra e mandalo a Claude.
pause
exit /b 1

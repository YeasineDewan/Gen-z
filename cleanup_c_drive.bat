@echo off
echo Starting C Drive Cleanup...
echo.

REM Clear Windows Temp files
echo Cleaning Windows Temp files...
del /q /f /s "%TEMP%\*" 2>nul
for /d %%x in ("%TEMP%\*") do rd /s /q "%%x" 2>nul

REM Clear System Temp files
echo Cleaning System Temp files...
del /q /f /s "C:\Windows\Temp\*" 2>nul
for /d %%x in ("C:\Windows\Temp\*") do rd /s /q "%%x" 2>nul

REM Clear Prefetch files
echo Cleaning Prefetch files...
del /q /f /s "C:\Windows\Prefetch\*" 2>nul

REM Clear Recent files
echo Cleaning Recent files...
del /q /f /s "%USERPROFILE%\Recent\*" 2>nul

REM Clear Browser Caches
echo Cleaning Browser Caches...

REM Chrome Cache
if exist "%LOCALAPPDATA%\Google\Chrome\User Data\Default\Cache" (
    del /q /f /s "%LOCALAPPDATA%\Google\Chrome\User Data\Default\Cache\*" 2>nul
)

REM Edge Cache
if exist "%LOCALAPPDATA%\Microsoft\Edge\User Data\Default\Cache" (
    del /q /f /s "%LOCALAPPDATA%\Microsoft\Edge\User Data\Default\Cache\*" 2>nul
)

REM Firefox Cache
if exist "%LOCALAPPDATA%\Mozilla\Firefox\Profiles" (
    for /d %%x in ("%LOCALAPPDATA%\Mozilla\Firefox\Profiles\*") do (
        if exist "%%x\cache2" del /q /f /s "%%x\cache2\*" 2>nul
    )
)

REM Clear Recycle Bin
echo Emptying Recycle Bin...
rd /s /q C:\$Recycle.Bin 2>nul

REM Clear Windows Update Cache
echo Cleaning Windows Update Cache...
net stop wuauserv 2>nul
del /q /f /s "C:\Windows\SoftwareDistribution\Download\*" 2>nul
net start wuauserv 2>nul

REM Clear System Log Files
echo Cleaning System Log Files...
for /f "tokens=*" %%G in ('wevtutil.exe el') do wevtutil.exe cl "%%G" 2>nul

REM Run Disk Cleanup
echo Running Windows Disk Cleanup...
cleanmgr /sagerun:1

echo.
echo C Drive cleanup completed!
echo Press any key to exit...
pause >nul
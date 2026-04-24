@echo off
setlocal EnableExtensions
set PYTHONUTF8=1

cd /d "%~dp0"

call :pick_python
if errorlevel 1 goto no_python

"%PYTHON_CMD%" "%CD%\run.py" %*
exit /b %ERRORLEVEL%

:pick_python
if exist ".venv\Scripts\python.exe" (
    set "PYTHON_CMD=%CD%\.venv\Scripts\python.exe"
    exit /b 0
)

if exist ".venv\bin\python.exe" (
    set "PYTHON_CMD=%CD%\.venv\bin\python.exe"
    exit /b 0
)

if exist "venv\Scripts\python.exe" (
    set "PYTHON_CMD=%CD%\venv\Scripts\python.exe"
    exit /b 0
)

if exist "venv\bin\python.exe" (
    set "PYTHON_CMD=%CD%\venv\bin\python.exe"
    exit /b 0
)

for /f "delims=" %%I in ('where python 2^>nul') do (
    set "PYTHON_CMD=%%I"
    exit /b 0
)

exit /b 1

:no_python
echo.
echo No working Python interpreter was found.
echo Expected one of:
echo   .venv\Scripts\python.exe
echo   .venv\bin\python.exe
echo   venv\Scripts\python.exe
echo   venv\bin\python.exe
echo   python on PATH
exit /b 1

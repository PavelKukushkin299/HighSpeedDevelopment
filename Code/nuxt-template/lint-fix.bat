@echo off
echo Running ESLint fix on current file...

set ESLINT_CMD=.\node_modules\.bin\eslint.cmd

if not exist "%ESLINT_CMD%" (
    echo [ERROR] ESLint not found!
    pause
    exit /b 1
)

call "%ESLINT_CMD%" --fix "%1"

if %errorlevel% equ 0 (
    echo [SUCCESS] File linted and fixed successfully!
) else (
    echo [WARNING] ESLint found errors that cannot be auto-fixed.
)


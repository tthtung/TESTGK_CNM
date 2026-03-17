@echo off
REM Product Management System Setup Script for Windows

echo.
echo ╔════════════════════════════════════════════╗
echo ║   Product Management System Setup          ║
echo ║   Windows Setup Script                     ║
echo ╚════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js found

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed
    pause
    exit /b 1
)
echo ✓ npm found

REM Check if Docker is installed
where docker >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Docker is not installed or not in PATH
    echo You need Docker to run DynamoDB Local
    echo Please install Docker from https://www.docker.com/
    pause
    exit /b 1
)
echo ✓ Docker found

echo.
echo 📦 Installing dependencies...
echo.
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed

echo.
echo 🐳 Starting Docker DynamoDB Local...
echo.
call docker-compose up -d
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to start Docker
    pause
    exit /b 1
)
echo ✓ DynamoDB Local started

REM Wait for DynamoDB to be ready
echo.
echo ⏳ Waiting for DynamoDB to be ready...
timeout /t 3 /nobreak

echo.
echo 📋 Setting up database...
call node scripts/setup-db.js
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Database setup warning (may be normal)
)

echo.
echo ╔════════════════════════════════════════════╗
echo ║   ✓ Setup Complete!                        ║
echo ╚════════════════════════════════════════════╝
echo.
echo To start the application, run:
echo   npm run dev        (Development with auto-reload)
echo   npm start          (Production mode)
echo.
echo Then open: http://localhost:3000
echo.
pause

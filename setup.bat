@echo off
echo ====================================
echo SPARS - Uganda Ministry of Health
echo Development Setup Script
echo ====================================
echo.

:menu
echo Please choose an option:
echo 1. Initial Setup (Install dependencies)
echo 2. Start Development Servers
echo 3. Setup Database
echo 4. Run Database Migrations
echo 5. Seed Sample Data
echo 6. Build for Production
echo 7. Run with Docker
echo 8. Exit
echo.
set /p choice="Enter your choice (1-8): "

if "%choice%"=="1" goto setup
if "%choice%"=="2" goto dev
if "%choice%"=="3" goto database
if "%choice%"=="4" goto migrate
if "%choice%"=="5" goto seed
if "%choice%"=="6" goto build
if "%choice%"=="7" goto docker
if "%choice%"=="8" goto exit
echo Invalid choice. Please try again.
goto menu

:setup
echo.
echo Installing dependencies...
echo.
cd frontend
echo Installing frontend dependencies...
call npm install
cd ..\backend
echo Installing backend dependencies...
call npm install
cd ..
echo.
echo Dependencies installed successfully!
echo.
pause
goto menu

:dev
echo.
echo Starting development servers...
echo Backend will run on http://localhost:3001
echo Frontend will run on http://localhost:5173
echo.
echo Starting backend...
start "SPARS Backend" cmd /k "cd backend && npm run dev"
timeout /t 5 /nobreak > nul
echo Starting frontend...
start "SPARS Frontend" cmd /k "cd frontend && npm run dev"
echo.
echo Development servers started!
echo Press any key to return to menu...
pause > nul
goto menu

:database
echo.
echo Setting up database...
echo Make sure PostgreSQL is running!
echo.
set /p dbpass="Enter PostgreSQL password: "
echo.
echo Creating database...
psql -U postgres -h localhost -c "CREATE DATABASE spars_moh;"
echo Database created!
echo.
pause
goto menu

:migrate
echo.
echo Running database migrations...
cd backend
call npm run db:migrate
cd ..
echo.
echo Migrations completed!
pause
goto menu

:seed
echo.
echo Seeding sample data...
cd backend
call npm run db:seed
cd ..
echo.
echo Sample data created!
echo You can now login with:
echo - Admin: admin / AdminPass123!
echo - Manager: manager / ManagerPass123!
echo - Analyst: analyst / AnalystPass123!
echo - User: user / UserPass123!
echo.
pause
goto menu

:build
echo.
echo Building for production...
echo.
cd frontend
echo Building frontend...
call npm run build
cd ..\backend
echo Backend is ready for production (no build needed)
cd ..
echo.
echo Production build completed!
pause
goto menu

:docker
echo.
echo Running with Docker...
echo Make sure Docker is installed and running!
echo.
docker-compose up --build
echo.
echo Docker containers stopped.
pause
goto menu

:exit
echo.
echo Thank you for using SPARS setup script!
echo.
exit

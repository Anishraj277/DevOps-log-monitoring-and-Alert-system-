@echo off
echo ==============================================
echo    ObserveOps - DevOps Monitoring Platform
echo    Java Spring Boot + React Edition
echo ==============================================
echo.

set JAVA_HOME=C:\Program Files\Java\jdk-17
set PATH=%JAVA_HOME%\bin;%PATH%

echo [1/2] Starting Spring Boot Backend (port 4000)...
start "ObserveOps Backend" cmd /k "set JAVA_HOME=C:\Program Files\Java\jdk-17 && set PATH=%JAVA_HOME%\bin;%PATH% && cd backend && mvnw.cmd spring-boot:run"

echo [2/2] Starting React Frontend (port 5000)...
start "ObserveOps Frontend" cmd /k "cd frontend && node node_modules\vite\bin\vite.js"

echo.
echo Servers are starting! Backend takes ~30 seconds to fully start.
echo - Frontend:       http://localhost:5000/
echo - Backend API:    http://localhost:4000/api/
echo - WebSocket:      ws://localhost:4000/ws
echo.
echo To run with Docker: docker-compose up --build
echo.
timeout /t 8

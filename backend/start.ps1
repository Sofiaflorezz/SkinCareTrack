# Script para iniciar el backend
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SkinCareTrack - Backend Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar que estamos en el directorio correcto
if (-not (Test-Path "server.js")) {
    Write-Host "Error: server.js no encontrado. Asegúrate de estar en el directorio backend." -ForegroundColor Red
    exit 1
}

# Verificar que node_modules existe
if (-not (Test-Path "node_modules")) {
    Write-Host "Instalando dependencias..." -ForegroundColor Yellow
    npm install
}

Write-Host "Iniciando servidor en puerto 4000..." -ForegroundColor Green
Write-Host "Presiona Ctrl+C para detener el servidor" -ForegroundColor Gray
Write-Host ""

# Ejecutar el servidor
node server.js



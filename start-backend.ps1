# Script para iniciar el backend de SkinCareTrack
Write-Host "Iniciando backend de SkinCareTrack..." -ForegroundColor Cyan
Set-Location -Path "$PSScriptRoot\backend"
Write-Host "Directorio: $(Get-Location)" -ForegroundColor Gray
Write-Host "Ejecutando servidor en puerto 4000..." -ForegroundColor Green
node server.js



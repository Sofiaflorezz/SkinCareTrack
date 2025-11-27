# Script para iniciar el frontend de SkinCareTrack
Write-Host "Iniciando frontend de SkinCareTrack..." -ForegroundColor Cyan
Set-Location -Path "$PSScriptRoot\frontend"
Write-Host "Directorio: $(Get-Location)" -ForegroundColor Gray
Write-Host "Ejecutando servidor de desarrollo..." -ForegroundColor Green
npm run dev



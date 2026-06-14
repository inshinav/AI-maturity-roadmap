# deploy.ps1 — сборка и заливка «AI-maturity-roadmap» в подпапку inshinlab.com/AI-maturity-roadmap/
#
# Запуск (в PowerShell):
#   cd C:\Users\Alex\yasno-ai-maturity
#   ./deploy.ps1
#
# scp и ssh спросят пароль root в этом же окне — введёшь руками.
# Скрипт НЕ трогает nginx-конфиг. Если корень подпапки отдаёт 404 — один раз добавь
# location-блок из DEPLOY.md (шаг 3) и перезагрузи nginx.

$ErrorActionPreference = 'Stop'

$Proj   = 'C:\Users\Alex\yasno-ai-maturity'
$Base   = '/AI-maturity-roadmap/'
$Name   = 'AI-maturity-roadmap'
$Remote = 'root@inshinlab.com'
$WebDir = '/var/www/html'
$Mirror = Join-Path $Proj "_deploy\$Name"

Set-Location $Proj

# 1. Сборка с правильным base (PowerShell-env, без MSYS-готчи)
Write-Host "==> Сборка (base=$Base)" -ForegroundColor Cyan
$env:VITE_BASE_PATH = $Base
npm run build
Remove-Item Env:\VITE_BASE_PATH
if ($LASTEXITCODE -ne 0) { throw "Сборка упала" }

# 2. Зеркало dist -> _deploy\AI-maturity-roadmap
Write-Host "==> Зеркалю dist -> $Mirror" -ForegroundColor Cyan
Remove-Item -Recurse -Force $Mirror -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force (Join-Path $Proj '_deploy') | Out-Null
Copy-Item -Recurse -Force (Join-Path $Proj 'dist') $Mirror

# Проверка, что base прошит в сборку
if (-not (Select-String -Quiet -Path (Join-Path $Mirror 'index.html') -Pattern "$Base`assets/")) {
  throw "В index.html нет ссылок на ${Base}assets/ — проверь VITE_BASE_PATH"
}

# 3. Заливка на сервер (введи пароль root)
Write-Host "==> scp -> ${Remote}:$WebDir/  (спросит пароль)" -ForegroundColor Cyan
scp -r $Mirror "${Remote}:$WebDir/"
if ($LASTEXITCODE -ne 0) { throw "scp упал" }

# 4. Права (scp кладёт под root 600/700 -> www-data ловит 403/404)
Write-Host "==> chmod на сервере (спросит пароль)" -ForegroundColor Cyan
ssh $Remote "chmod -R a+rX $WebDir/$Name"
if ($LASTEXITCODE -ne 0) { throw "ssh chmod упал" }

# 5. Проверка
Write-Host "==> Проверка https://inshinlab.com/$Name/" -ForegroundColor Cyan
curl.exe -sI "https://inshinlab.com/$Name/" | Select-Object -First 1
$html = curl.exe -s "https://inshinlab.com/$Name/"
if ($html | Select-String -Quiet -Pattern "/$Name/assets/") {
  Write-Host "OK: ассеты подхватились, сайт живой -> https://inshinlab.com/$Name/" -ForegroundColor Green
} else {
  Write-Host "Внимание: не вижу ссылок на /$Name/assets/ в ответе. Если 404 — добавь nginx location-блок (DEPLOY.md, шаг 3) и перезагрузи nginx." -ForegroundColor Yellow
}

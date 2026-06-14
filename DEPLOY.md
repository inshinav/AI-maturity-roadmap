# Деплой — inshinlab.com/AI-maturity-roadmap/

Статический Vite-сайт в подпапке VPS (как `yasno`, `yasno-growth-strategy`,
`Yasno-growth-bot`). Сервер: VPS inshinlab.com (apex-лендинг в `/var/www/html`),
nginx, `root /var/www/html`, конфиг `/etc/nginx/sites-available/inshinlab.com`.
SSH — `root@inshinlab.com`, пароль. Заливка — **через PowerShell** на машине Alex
(Claude по SSH не ходит и креды не трогает); скрипт `deploy.ps1` всё делает сам,
пароль вводит Alex в открытом окне PowerShell.

Подпапка `/AI-maturity-roadmap/` не конфликтует с apex `location /` — nginx матчит
более точный префикс первым. Регистр важен: путь, папка и nginx-локейшн — ровно
`AI-maturity-roadmap`.

> Локальная папка проекта называется `yasno-ai-maturity`; репозиторий и прод-путь —
> `AI-maturity-roadmap`. Это нормально: совпадать им не обязательно.

---

## Быстрый путь: один скрипт

В PowerShell:

```powershell
cd C:\Users\Alex\yasno-ai-maturity
./deploy.ps1
```

`deploy.ps1` пересобирает с правильным `base`, зеркалит в `_deploy\AI-maturity-roadmap`,
заливает по scp, чинит права, перезагружает nginx и проверяет curl-ом. Пароль root
вводится в окне (scp и ssh спросят сами).

---

## Шаги вручную (если нужно по частям)

### 1. Сборка с base (PowerShell — env-переменная, без MSYS-готчи)

```powershell
cd C:\Users\Alex\yasno-ai-maturity
$env:VITE_BASE_PATH = '/AI-maturity-roadmap/'
npm run build
Remove-Item -Recurse -Force .\_deploy\AI-maturity-roadmap -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force .\_deploy | Out-Null
Copy-Item -Recurse -Force .\dist .\_deploy\AI-maturity-roadmap
Remove-Item Env:\VITE_BASE_PATH
```

> Из git-bash вместо этого: `MSYS_NO_PATHCONV=1 VITE_BASE_PATH=/AI-maturity-roadmap/ npm run build --prefix C:/Users/Alex/yasno-ai-maturity`
> (именно Windows-путь `C:/...`; под `MSYS_NO_PATHCONV` `/c/`-путь в `--prefix` ломается).

### 2. Заливка на сервер (scp из PowerShell)

```powershell
scp -r .\_deploy\AI-maturity-roadmap root@inshinlab.com:/var/www/html/
```

### 3. nginx — SPA-fallback (одноразово, .htaccess nginx игнорирует)

В `/etc/nginx/sites-available/inshinlab.com`, после строки `root /var/www/html;`, добавить:

```nginx
location /AI-maturity-roadmap/ {
    try_files $uri $uri/ /AI-maturity-roadmap/index.html;
}
```

### 4. Права + перезагрузка nginx

```powershell
ssh root@inshinlab.com "chmod -R a+rX /var/www/html/AI-maturity-roadmap && nginx -t && systemctl reload nginx"
```

> `chmod` обязателен: scp кладёт файлы под root 600/700 → www-data ловит 403/404.

### 5. Проверка (из PowerShell)

```powershell
curl.exe -sI  https://inshinlab.com/AI-maturity-roadmap/
curl.exe -s   https://inshinlab.com/AI-maturity-roadmap/ | Select-String -Pattern '/AI-maturity-roadmap/assets/'
```

Ожидаем `HTTP/…  200` и ссылки на `/AI-maturity-roadmap/assets/…`.

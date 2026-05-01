# ТЦ «Вымпел» — сайт

Маркетинговый сайт + каталог для B2B-дистрибьютора ингредиентов для мясопереработки.

**Стек:** Next.js 15 · TypeScript · Tailwind v4 · PayloadCMS 3 · PostgreSQL 16 · Yandex Cloud

---

## Быстрый старт (без БД, только лендинг)

```bash
# 1. Клонировать и установить зависимости
git clone https://github.com/your-org/tc-vympel.git
cd tc-vympel
npm install

# 2. Создать файл окружения
cp .env.example .env.local

# 3. Запустить dev-сервер
npm run dev
# Сайт: http://localhost:3000
```

> Без `DATABASE_URI` PayloadCMS не запустится, но главная страница (`/`) работает полностью —
> все данные захардкожены в `src/lib/content.ts`.

---

## Полный запуск с PayloadCMS (каталог, админка, заявки в БД)

### Шаг 1 — Настроить переменные окружения

Скопировать `.env.example` → `.env.local` и заполнить:

```env
# База данных (Postgres)
DATABASE_URI=postgresql://postgres:password@localhost:5432/tcvympel

# PayloadCMS — любая случайная строка ≥32 символа
PAYLOAD_SECRET=сгенерируй_случайную_строку_здесь

# Telegram-уведомления о заявках
TELEGRAM_BOT_TOKEN=1234567890:AAAA...    # получить у @BotFather
TELEGRAM_CHAT_ID=-1001234567890          # ID группы (отрицательное число)

# Email-уведомления (Resend)
RESEND_API_KEY=re_...                    # resend.com
LEADS_EMAIL_TO=sales@tcvympel.ru

# Яндекс.Метрика
NEXT_PUBLIC_METRIKA_ID=12345678          # номер счётчика

# URL сайта (для Payload)
NEXT_PUBLIC_URL=http://localhost:3000
```

### Шаг 2 — Запустить PostgreSQL через Docker

```bash
# Поднять только базу данных (и MinIO для локального S3)
docker compose -f docker/docker-compose.yml up postgres minio -d

# Проверить что база работает
docker compose -f docker/docker-compose.yml ps
```

### Шаг 3 — Запустить dev-сервер

```bash
npm run dev
```

При первом запуске Payload автоматически создаёт все таблицы (`push: true` в dev-режиме).

| URL | Что |
|---|---|
| http://localhost:3000 | Главная страница |
| http://localhost:3000/catalog | Каталог продукции |
| http://localhost:3000/brands | Бренды |
| http://localhost:3000/admin | Payload CMS админ-панель |
| http://localhost:9001 | MinIO Console (логин: minioadmin / minioadmin) |

### Шаг 4 — Создать первого пользователя

Открыть http://localhost:3000/admin → откроется форма создания admin-пользователя.

### Шаг 5 — Заполнить начальный контент

```bash
# Засидировать категории и бренды из src/lib/content.ts
npx tsx src/payload/seed.ts
```

После этого в `/admin/collections/categories` и `/admin/collections/brands` появятся данные.

---

## Структура окружений

| Окружение | Как запускать |
|---|---|
| **Local dev** | `npm run dev` + Postgres в Docker |
| **Docker прод** | `docker compose -f docker/docker-compose.yml up` (билдит из Dockerfile) |
| **Yandex Cloud** | `git push main` → GitHub Actions → Yandex Container Registry → VM |

---

## Полезные команды

```bash
# Запустить dev
npm run dev

# Проверить TypeScript
npm run typecheck

# Линт
npm run lint

# Продакшен-билд (проверка перед деплоем)
npm run build

# Засидировать базу (после запуска Postgres)
npx tsx src/payload/seed.ts

# Сгенерировать типы Payload из схемы (после изменения коллекций)
npx payload generate:types

# Запустить только Postgres
docker compose -f docker/docker-compose.yml up postgres -d

# Запустить всё локально в Docker (включая приложение)
docker compose -f docker/docker-compose.yml up

# Остановить Docker
docker compose -f docker/docker-compose.yml down
```

---

## Настройка Telegram-бота для уведомлений

1. Написать [@BotFather](https://t.me/BotFather) → `/newbot` → получить `TELEGRAM_BOT_TOKEN`
2. Добавить бота в группу/канал менеджеров
3. Получить `TELEGRAM_CHAT_ID`:
   ```bash
   curl "https://api.telegram.org/bot<TOKEN>/getUpdates"
   # В ответе найти "chat":{"id": ...} — это и есть TELEGRAM_CHAT_ID
   ```
4. Вставить оба значения в `.env.local`

После этого каждая заявка с сайта будет приходить в Telegram в течение секунды.

---

## Настройка Resend (email)

1. Зарегистрироваться на [resend.com](https://resend.com)
2. Добавить домен `tcvympel.ru` → верифицировать DNS-записи
3. Создать API Key → вставить в `RESEND_API_KEY`
4. `LEADS_EMAIL_TO` — email куда идут заявки (например `sales@tcvympel.ru`)

---

## Деплой в Yandex Cloud

### Первый раз (создать инфраструктуру)

```bash
cd infra/terraform

# Заполнить переменные
cat > terraform.tfvars << 'EOF'
folder_id   = "b1g..."          # Yandex Cloud folder ID
ssh_pub_key = "ssh-rsa AAAA..."  # публичный SSH-ключ
db_password = "сильный_пароль"
registry_id = ""                 # оставить пустым, создастся автоматически
EOF

terraform init
terraform apply
# Получишь IP виртуальной машины: vm_external_ip = "..."
# и адрес базы: pg_host = "..."
```

### GitHub Secrets для автодеплоя

В настройках репозитория (Settings → Secrets and variables → Actions) добавить:

| Secret | Описание |
|---|---|
| `YC_KEY_JSON` | JSON сервисного аккаунта Yandex Cloud (с правами Container Registry Writer) |
| `YC_REGISTRY_ID` | ID Container Registry (создаётся Terraform или вручную в консоли YC) |
| `PROD_HOST` | IP-адрес виртуальной машины |
| `PROD_USER` | `deploy` |
| `PROD_SSH_KEY` | Приватный SSH-ключ (пара к `ssh_pub_key` из Terraform) |
| `NEXT_PUBLIC_METRIKA_ID` | Номер счётчика Метрики |

### Триггер деплоя

```bash
git push origin main
# Автоматически: lint → build → docker push → SSH deploy
```

### Ручной откат

```bash
ssh deploy@<VM_IP>
cd /srv/tc-vympel
# Посмотреть доступные образы
docker images | grep tc-vympel

# Откатиться на конкретный SHA
IMAGE_TAG=<предыдущий_sha> docker compose up -d --no-deps app
```

---

## Переменные окружения — полный список

| Переменная | Обязательная | Описание |
|---|---|---|
| `DATABASE_URI` | для CMS и заявок в БД | `postgresql://user:pass@host:5432/db` |
| `PAYLOAD_SECRET` | для CMS | случайная строка ≥ 32 символа |
| `TELEGRAM_BOT_TOKEN` | для уведомлений | токен бота от @BotFather |
| `TELEGRAM_CHAT_ID` | для уведомлений | ID группы/канала (число) |
| `RESEND_API_KEY` | для email | ключ от resend.com |
| `LEADS_EMAIL_TO` | для email | куда слать заявки |
| `NEXT_PUBLIC_METRIKA_ID` | для аналитики | номер счётчика |
| `NEXT_PUBLIC_URL` | для Payload admin | URL сайта (`https://www.tcvympel.ru`) |
| `S3_BUCKET` | для медиафайлов в проде | bucket в Yandex Object Storage |
| `S3_ENDPOINT` | для медиафайлов | `https://storage.yandexcloud.net` |
| `S3_ACCESS_KEY` | для медиафайлов | ключ доступа YC |
| `S3_SECRET_KEY` | для медиафайлов | секретный ключ YC |

---

## Добавление контента через админку

| Что добавить | Раздел в /admin |
|---|---|
| Продукты каталога | Collections → Products |
| Категории | Collections → Categories |
| Бренды | Collections → Brands |
| Кейсы клиентов | Collections → Cases *(добавить в MVP-3)* |
| Статьи блога | Collections → Posts |
| Просмотр заявок | Collections → Leads |
| Телефоны/адреса | Globals → Site Settings |

---

## Дорожная карта

| Итерация | Статус | Что |
|---|---|---|
| MVP-1 | ✅ | Главная, форма КП, pipeline, SEO, Metrika, Docker, Terraform, CI/CD |
| MVP-2 | ✅ | PayloadCMS, каталог `/catalog`, бренды `/brands`, доп. формы |
| MVP-3 | 🔜 | `/about`, `/blog`, `/contacts` с Яндекс.Картой |
| Backlog | — | CRM-интеграция, A/B, EN-версия, личный кабинет |
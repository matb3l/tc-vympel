# CLAUDE.md — конвенции репо ТЦ «Вымпел»

## Проект

Маркетинговый сайт + мини-каталог B2B-дистрибьютора ингредиентов для мясопереработки.  
Стек: Next.js 15 (App Router) · TypeScript strict · Tailwind v4 · PayloadCMS 3 · PostgreSQL 16 · Yandex Cloud.

Детали архитектуры → `docs/plan.md`.  
Весь копирайт → `docs/copy.md`.  
Инвентарь изображений → `docs/visuals.md`.

---

## Структура кода

```
src/
  app/
    (site)/          # публичный сайт
    (payload)/       # Payload CMS admin (MVP-2)
    actions/         # Server Actions
    api/             # route handlers
  components/
    sections/        # секции страниц (только composition + контент)
    layout/          # Header, Footer, CallbackDock
    ui/              # примитивы (Button, etc.) — без бизнес-логики
  lib/
    leads/           # pipeline заявок: schema → pipeline → notifiers → crm-hooks
    analytics/       # Metrika + reachGoal
    seo/             # JSON-LD генераторы
    content.ts       # все статичные данные сайта (brands, categories, faq…)
    utils.ts         # cn() и мелочи
  payload/           # PayloadCMS collections + globals (MVP-2)
  styles/
    globals.css      # Tailwind @theme + @utility + @layer base
```

---

## Стиль кода

- **TypeScript strict** — никаких `any` без крайней нужды.
- **Компоненты** — функции, не классы. `'use client'` только там, где нужно состояние или браузерные API.
- **Импорты** — абсолютные через `@/`. Никаких `../../`.
- **CSS** — только Tailwind утилиты. Никаких inline-стилей и внешних CSS-файлов, кроме `globals.css`.
- **Без комментариев** к очевидному коду. Комментарий — только если объясняет нетривиальное «почему».
- **Без лишних абстракций** — не создавать хуки/HOC/провайдеры без явной необходимости.

---

## Дизайн-токены (Industrial Premium)

| Токен | Значение | Использование |
|---|---|---|
| `bg-bg` | `#0a0a0a` | Основной фон |
| `bg-surface` | `#141414` | Карточки, панели |
| `bg-surface-2` | `#1c1c1c` | Hover-состояния |
| `border-border` | `#262626` | Все линии/границы |
| `text-fg` | `#f4f1eb` | Основной текст |
| `text-fg-muted` | `#a8a29e` | Вспомогательный текст |
| `text-fg-dim` | `#6b6862` | Очень мелкий текст |
| `bg-accent` / `text-accent` | `#b8002b` | CTA-кнопки, акценты |
| `text-chrome` | `#c8a24f` | Цифры, eyebrow, иконки |

Шрифты: Inter (sans, body) · Inter (display, headlines) · JetBrains Mono (числа, коды).  
Не менять токены без согласования дизайна.

---

## Lead Pipeline

Все заявки проходят через `src/lib/leads/pipeline.ts`:

```
Форма → Server Action (submitLead.ts)
  → dispatchLead(event)
    → notifyTelegram  (Telegram-бот)
    → notifyEmail     (Resend)
    → crmHooks[]      (пустой в V1, Bitrix/amo в V2)
```

**Никогда** не писать notify-логику напрямую в Server Action. Только через `dispatchLead`.

---

## Переменные окружения

Шаблон → `.env.example`. Никогда не коммитить `.env.local`.

Обязательные для прода:
- `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`
- `RESEND_API_KEY` + `LEADS_EMAIL_TO`
- `NEXT_PUBLIC_METRIKA_ID`
- `DATABASE_URI` (MVP-2, PayloadCMS)
- `PAYLOAD_SECRET` (MVP-2, PayloadCMS)

---

## Деплой

Прод: **Yandex Cloud** (Compute VM + Managed PostgreSQL + Object Storage + CDN).  
Триггер: `git push main` → GitHub Actions `deploy.yml` → Docker → SSH на VM.  
IaC: `infra/terraform/`. Один `terraform apply` поднимает окружение с нуля.  
Откат: `IMAGE_TAG=<prev-sha> docker compose up -d --no-deps app` на VM.

---

## Итерации (roadmap)

| Итерация | Что |
|---|---|
| MVP-1 ✅ | Главная, форма КП, lead-pipeline, SEO, Metrika, Docker, Terraform, GHA |
| MVP-2 | PayloadCMS + PostgreSQL, каталог `/catalog`, бренды `/brands`, доп. формы |
| MVP-3 | `/about`, `/blog`, `/contacts` с Яндекс.Картой |
| Backlog | CRM-хук, A/B-тесты, EN-версия, личный кабинет, Jivo-чат |

Полный план → `docs/plan.md`.
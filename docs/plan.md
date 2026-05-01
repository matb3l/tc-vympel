# План: лендинг + мини-сайт ТЦ «Вымпел»

## Контекст

**Кто:** ТС «Вымпел» — российский B2B-дистрибьютор ингредиентов, оболочек, добавок и упаковки для предприятий мясопереработки и пищепрома. На рынке с 1995 г. Эксклюзивные представительства PROMAR (ES), Jelu (DE), Bidar (KZ), NDV Foods (FR). Офисы в Москве, Нижнем Новгороде, СПб.

**Проблема:** при росте рынка мясопереработки в РФ продажи компании падают. Текущий сайт `tcvympel.ru` — устаревший, не конвертирует, не отражает позицию лидера, плохо ранжируется. Закупщики и технологи мясопереработки не получают ни доверия, ни сценариев захвата лида.

**Цель:** новый сайт, который:
1. Возвращает позицию «премиум-дистрибьютор №1» в восприятии рынка (Industrial Premium-эстетика).
2. Преобразует трафик в лиды через многоуровневый funnel: запрос КП, образцы, скачивание PDF-каталога, click-to-call.
3. Даёт маркетингу самостоятельно управлять каталогом, брендами, кейсами и блогом без разработки.
4. Готов к 2026: SEO-структура, Core Web Vitals, аналитика, доступность, скорость, IaC-деплой в Yandex Cloud.

**Ограничения:**
- Хостинг и хранение данных — только в РФ (152-ФЗ, риски блокировок западных PaaS).
- MVP-1 в прод за 2-3 недели; остальные модули — итерациями.
- Контент частично парсим со старого сайта, добиваем плейсхолдерами + копирайтинг по ходу.

---

## Архитектурные решения

| Слой | Выбор | Почему |
|---|---|---|
| Frontend | Next.js 15 (App Router, RSC, Server Actions) + React 19 + TypeScript strict | стандарт 2026, SSR/ISR из коробки, Server Actions — нативные формы без своего API |
| Стайлинг | Tailwind v4 (CSS vars) + shadcn/ui (deeply customised) + Motion + Radix + Lucide | проверенный стек, но shadcn не «из коробки» — кастомизируем под Industrial Premium |
| CMS | PayloadCMS 3 (встраивается в тот же Next.js-проект) | один репо, одна БД, одна админка для каталога+заявок; self-hosted в РФ; TypeScript-схема |
| БД | PostgreSQL 16 (Yandex Managed PostgreSQL в проде, локально через docker) | требование Payload, проверенная БД, бэкапы у Я.Облака |
| Хранилище медиа | Yandex Object Storage (S3-API) + Yandex CDN | быстрая отдача в РФ, дешевле локального диска, готовая интеграция в Payload |
| Формы | React Hook Form + Zod (общие схемы между клиентом и Server Action) | предотвращает дубль валидации |
| Аналитика | Yandex Metrika (цели, вебвизор, карта кликов) + server-side события | отраслевой стандарт для РФ B2B |
| Lead-роутинг | Pipeline-слой: Telegram-бот → Email (SMTP/Resend) → Payload Lead-collection → (event hook для CRM в V2) | event-driven с самого начала, чтобы V2 не ломал архитектуру |
| Хостинг | Yandex Cloud Compute (1 VM) + Managed PostgreSQL + Object Storage + Yandex CDN; деплой Docker-образ через Container Registry | дёшево для лендинга, без k8s-overhead, IaC через Terraform |
| CI/CD | GitHub Actions: build → push в Yandex Container Registry → ssh+compose pull на VM; превью на каждый PR в отдельном compose-stack | без Vercel-зависимостей |
| Качество | Biome (lint+format), Vitest (unit), Playwright (e2e критичной формы заявки), TypeScript strict, eslint-plugin-rsc | минимум, но достаточный для лендинга |
| SEO | sitemap.ts, robots.ts, JSON-LD (Organization, Product, BreadcrumbList), OpenGraph, hreflang-готовность (RU only в V1) | базовый pack 2026 |
| i18n | next-intl установлен, RU only активен в V1 | архитектурный задел под EN-версию |
| Безопасность | CSP nonce-based, hCaptcha/Yandex SmartCaptcha на формах, rate-limit, sanitization | защита от ботов и спама в заявках |

---

## Архитектура: Industrial Premium дизайн-токены

```css
/* src/styles/theme.css (выдержка) */
:root {
  --bg: #0A0A0A;          /* deep black */
  --surface: #141414;     /* panels */
  --surface-2: #1C1C1C;   /* hover */
  --border: #262626;
  --fg: #F4F1EB;          /* ivory off-white */
  --fg-muted: #A8A29E;
  --accent: #B8002B;      /* deep burgundy */
  --accent-hover: #8B0000;
  --chrome: #C8A24F;      /* champagne / chrome */
  --success: #4F8A3F;
}
```

**Типографика:**
- Display: Inter Display (heavy, tracking-tight) — H1-H2.
- Body: Inter (variable) — параграфы.
- Mono: Geist Mono — числа, спецификации, ИНН/телефоны.
- Все шрифты self-hosted из `public/fonts/` через `next/font/local` (без CDN Google).

**Принципы:**
- Высокий контраст, крупные lead-числа («30 лет», «4 страны брендов», «3 филиала»).
- Микро-анимации Motion на скролл, без декоративного «вау» — каждое движение служит навигации.
- Макро-фотография ингредиентов и производств (текстура, deep shadow), не «стоковые улыбки».
- Reduced-motion и WCAG AA минимум.

---

## Структура проекта

```
tc-vympel/
├── src/
│   ├── app/
│   │   ├── (site)/
│   │   │   ├── page.tsx                  # главная-лендинг
│   │   │   ├── catalog/
│   │   │   │   ├── page.tsx              # листинг + фильтры
│   │   │   │   └── [slug]/page.tsx       # карточка продукта/категории
│   │   │   ├── brands/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── contacts/page.tsx
│   │   │   ├── thank-you/page.tsx
│   │   │   └── layout.tsx                # Header + Footer + CallbackDock
│   │   ├── (payload)/admin/[[...segments]]/page.tsx  # Payload UI
│   │   ├── api/
│   │   │   ├── leads/route.ts            # POST: приём лида из Server Action
│   │   │   ├── catalog-pdf/route.ts      # gated download
│   │   │   └── [...payload]/route.ts     # Payload REST/Local API
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── layout.tsx                    # шрифты, Metrika, CSP
│   ├── components/
│   │   ├── ui/                           # shadcn primitives, кастомизированные
│   │   ├── sections/                     # секции лендинга (Hero, Stats, Categories, BrandsMarquee, Geography, Cases, LeadForm, FAQ)
│   │   ├── layout/                       # Header, MobileMenu, Footer, CallbackDock (плавающий CTA)
│   │   └── forms/                        # QuoteRequestForm, SamplesRequestForm, CatalogDownloadForm
│   ├── lib/
│   │   ├── analytics/                    # metrika.ts, events.ts (типизированные goals)
│   │   ├── leads/                        # pipeline.ts, notify-telegram.ts, notify-email.ts, crm-hooks.ts
│   │   ├── seo/                          # metadata, JSON-LD генераторы
│   │   ├── motion/                       # presets для Motion (in-view, stagger)
│   │   └── utils.ts
│   ├── payload/
│   │   ├── payload.config.ts
│   │   ├── collections/                  # Products, Categories, Brands, Cases, Posts, Leads, Media, Users
│   │   └── globals/                      # SiteSettings, HeroContent, Contacts
│   ├── content/                          # парсинг старого сайта → seed.ts
│   └── styles/
│       ├── globals.css
│       └── theme.css                     # Industrial Premium tokens
├── public/
│   ├── fonts/                            # Inter Display, Inter, Geist Mono
│   └── images/
├── docker/
│   ├── Dockerfile                        # multi-stage prod build
│   └── docker-compose.yml                # local dev: app + postgres + minio
├── infra/terraform/                      # Yandex Cloud IaC
│   ├── main.tf, compute.tf, postgres.tf, object-storage.tf, cdn.tf, dns.tf
├── .github/workflows/
│   ├── ci.yml
│   └── deploy.yml
├── biome.json
├── next.config.ts
├── playwright.config.ts
├── tsconfig.json
└── CLAUDE.md
```

---

## Лендинг: секции и контент-схема

| # | Секция | Назначение | Компонент |
|---|---|---|---|
| 1 | Sticky Header | логотип, навигация, телефон, CTA «Запросить КП» | `layout/Header.tsx` |
| 2 | Hero | «Ингредиенты, оболочки и упаковка для лидеров мясопереработки» + лид-числа («30 лет», «4 эксклюзивных бренда», «3 филиала») + 2 CTA: КП / Образцы | `sections/Hero.tsx` |
| 3 | Социальное доказательство | logo-bar клиентов + якорные цифры (т/год поставлено, географий) | `sections/Stats.tsx` |
| 4 | Категории продукции | 6-8 карточек: Белки → Оболочки → Добавки → Упаковка → Сетки → Маркировка → Консалтинг. Hover-раскрытие. | `sections/Categories.tsx` |
| 5 | Бренды-партнёры | marquee+grid: PROMAR, Jelu, Bidar, NDV Foods + краткое УТП каждого | `sections/BrandsMarquee.tsx` |
| 6 | Кейсы (3-5 коротких) | «как помогли цеху N» — измеримый результат | `sections/Cases.tsx` |
| 7 | География и логистика | карта с филиалами, сроки доставки в основные регионы | `sections/Geography.tsx` |
| 8 | Lead Form | многошаговая форма КП (тип производства → объём → контакты) с Zod-валидацией, Server Action | `sections/LeadForm.tsx` + `forms/QuoteRequestForm.tsx` |
| 9 | FAQ | 8-12 вопросов закупщика (минимальная партия, документы, образцы, ВЭД, цены) | `sections/FAQ.tsx` |
| 10 | Footer | контакты филиалов, реквизиты, ссылки, социалки | `layout/Footer.tsx` |
| ★ | CallbackDock | плавающая кнопка «Заказать звонок» в правом нижнем углу (mobile + desktop) | `layout/CallbackDock.tsx` |

---

## Lead Pipeline (event-driven)

`src/lib/leads/pipeline.ts` — единая точка входа:

```ts
type LeadEvent = { type: 'quote' | 'samples' | 'catalog' | 'callback', payload: LeadPayload }

dispatchLead(event) →
  1. payload.create('leads', ...)             // в БД
  2. notifyTelegram(event)                    // в группу МП
  3. notifyEmail(event)                       // на sales@
  4. for hook of crmHooks: await hook(event)  // V2: Bitrix/amo
```

В V1 `crmHooks` — пустой массив. В V2 добавляется без правок UI/форм.

---

## Инфраструктура (Yandex Cloud)

**Минимальный прод-стек:**
- 1× Compute Cloud VM (2 vCPU / 4 GB / Ubuntu 24.04) — Docker + Caddy (TLS)
- 1× Managed PostgreSQL (s2.micro, 2 vCPU / 8 GB / 50 GB SSD)
- 1× Object Storage bucket (медиа)
- 1× CDN profile (origin = bucket)
- 1× Container Registry (приватный)
- DNS → перевод A/CNAME `tcvympel.ru` на VM (с согласия клиента)

**Деплой-флоу:**
1. PR → GitHub Actions: lint+типы+тесты+build.
2. Merge в `main` → собирает Docker-образ → пушит в `cr.yandex/<reg>/tc-vympel:sha`.
3. SSH-action на прод-VM: `docker compose pull && docker compose up -d` с health-check.
4. Откат: `docker compose up -d --force-recreate <prev-tag>` через переменную в Vault.

**Бэкапы:**
- Managed PostgreSQL — авто-бэкап 7 дней включён.
- Bucket — versioning + lifecycle 30 дней.
- Cron на VM экспортирует Payload-коллекцию `Leads` в S3 ежедневно (CSV).

**IaC:** всё описано в `infra/terraform/`. Один `terraform apply` поднимает окружение с нуля.

---

## Дорожная карта итераций

### MVP-1 (2-3 недели) — «продаёт уже сегодня»
- Скелет проекта: Next 15 + Tailwind v4 + shadcn + Payload + Postgres (docker-compose).
- Industrial Premium тема (tokens, шрифты, базовые UI-компоненты).
- Главная (10 секций выше) на захардкоженном контенте + парсинг старого сайта в seed.
- Multi-step форма «Запросить КП» с валидацией Zod + Server Action.
- Lead pipeline: запись в Payload + Telegram-бот + email.
- Yandex Metrika + цели на каждый шаг funnel.
- SEO базовый: meta, OpenGraph, sitemap, robots, JSON-LD Organization.
- Терраформ-инфра + GHA-деплой + домен → прод.
- Playwright: один e2e на happy path формы.

### MVP-2 (+1-2 недели) — каталог
- Payload-коллекции `Products`, `Categories`, `Brands` + сидер из старого сайта.
- `/catalog` с фильтрами (категория, бренд, тип производства).
- `/catalog/[slug]` — карточка с CTA «Запросить КП по этой позиции» (форма с предзаполнением).
- `/brands` + `/brands/[slug]`.
- Доп-формы: «Заказать образцы», «Скачать PDF-каталог» (email-gate).

### MVP-3 (+1-2 недели) — доверие и контент
- `/about` с историей, командой, документами, сертификатами.
- `/blog` (Posts + теги) — для SEO лонграна и экспертизы.
- `/contacts` с картой Яндекса по филиалам, formal callback-форма.
- Страницы решений по типам мясопереработки (для SEO).

### Backlog (после MVP)
- CRM-хук в Bitrix24 / amoCRM (как только клиент даст ключи).
- A/B-тесты hero и CTA через Yandex Metrika эксперименты.
- EN-версия через next-intl.
- Личный кабинет постоянного клиента.
- Чат-виджет (Jivo / Talk-Me).
- Расширенная аналитика воронки (Roistat / OWOX).

---

## Файлы первой итерации (что создаём)

**Конфиг и тулинг:**
- `package.json`, `tsconfig.json` (strict), `next.config.ts`, `biome.json`, `playwright.config.ts`
- `.github/workflows/{ci.yml,deploy.yml}`
- `docker/{Dockerfile,docker-compose.yml}`
- `infra/terraform/*.tf`
- `CLAUDE.md` — конвенции для будущих агентов

**Контент и сидеры:**
- `src/content/seed.ts` — парсинг tcvympel.ru
- `src/content/products.json`, `brands.json` — выгрузка

**Стили:**
- `src/styles/globals.css`, `src/styles/theme.css`
- `public/fonts/` — Inter Display, Inter, Geist Mono

**Payload:**
- `src/payload/payload.config.ts`
- `src/payload/collections/{Products,Categories,Brands,Cases,Posts,Leads,Media,Users}.ts`
- `src/payload/globals/{SiteSettings,HeroContent,Contacts}.ts`

**Frontend:**
- `src/app/layout.tsx`, `src/app/(site)/layout.tsx`, `src/app/(site)/page.tsx`
- `src/app/(site)/thank-you/page.tsx`
- `src/app/api/leads/route.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`
- `src/components/ui/*` (shadcn customised: Button, Input, Select, Sheet, Dialog, Tabs, Accordion, Card, Badge)
- `src/components/sections/*` (10 секций)
- `src/components/layout/{Header,MobileMenu,Footer,CallbackDock}.tsx`
- `src/components/forms/QuoteRequestForm.tsx`
- `src/lib/analytics/{metrika.ts,events.ts}`
- `src/lib/leads/{pipeline.ts,notify-telegram.ts,notify-email.ts}`
- `src/lib/seo/metadata.ts`
- `src/lib/motion/presets.ts`

---

## Верификация (как проверить готовность MVP-1)

1. **Локально:** `docker compose up` поднимает app+db+minio. На `localhost:3000` главная загружается, форма «Запросить КП» доходит до `/thank-you`.
2. **Lead pipeline:** отправляем тест-заявку → видим её в Payload `/admin/collections/leads` и в Telegram-группе и в почте.
3. **Lighthouse:** Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 100, SEO = 100 на главной (mobile+desktop).
4. **CWV:** LCP < 2.5s, INP < 200ms, CLS < 0.1 на 4G-симуляции.
5. **E2E:** `pnpm test:e2e` (Playwright) проходит сценарий заполнения формы.
6. **TypeCheck:** `pnpm tsc --noEmit` без ошибок.
7. **A11y:** axe-core в Playwright не выдаёт критических нарушений; вся форма проходима по `Tab`.
8. **SEO:** `curl /sitemap.xml` и `/robots.txt` отдают корректное; meta-теги и JSON-LD валидны через Google Rich Results.
9. **Прод:** деплой по `git push main` → GHA → VM. Домен открывается по HTTPS, Metrika считает заходы. Заявка в проде → лежит в БД, ушла в Telegram и email.
10. **IaC repeatability:** удаляем VM → `terraform apply` поднимает окружение из нуля за < 15 мин.

---

## Ключевые риски и митигации

| Риск | Митигация |
|---|---|
| Старый домен `tcvympel.ru` нужно перевести аккуратно (потеря SEO) | 301-редиректы со всех старых URL на новые; файл `redirects.ts` собран из парсинга sitemap старого сайта; sitemap submit в Yandex Webmaster и Google Search Console сразу после релиза |
| Yandex Cloud VM падает под нагрузкой / DDoS | CDN перед Caddy; rate-limit на API; Yandex DDoS-Protection включён; alert в Telegram на downtime |
| Лиды теряются если Telegram/email недоступны | сначала пишем в БД, потом нотифицируем; ретраи; daily-cron бэкап лидов в S3 |
| PayloadCMS-апдейты могут ломать схему | pin версии, миграции в коде, не трогаем мажоры до планового окна |
| Контент-собственники не успевают наполнить каталог | MVP-1 живёт без каталога; контент-команда наполняет к MVP-2 в админке без зависимостей от разработки |
| Шрифты и фото не лицензированы | в V1 — только OFL-шрифты (Inter, Geist Mono), фото со старого сайта или AI-генерация под бренд; перед MVP-3 — аудит лицензий с заказчиком |

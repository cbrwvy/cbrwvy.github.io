# Иван Курылев — CV (machine-readable)

> Упрощённая версия резюме для ИИ-агентов и скрининга. Человекочитаемая страница: рядом HTML / PDF.

```yaml
name: Иван Курылев
role: Senior Fullstack Developer (Backend-focused)
experience_years: ~7
experience_type: commercial + product
company: ImageSpark (2019-09-04 — 2026-07-23)
domain: Web, EdTech, AI
stack_core: PHP, Laravel, Vue.js
open_to_languages: Go (no production experience yet; ready to learn on the job)
work_format: remote preferred
status: open to offers
languages:
  ru: native
  en: reading documentation
contacts:
  email: cyberwavy@gmail.com
  telegram: https://t.me/cbrwvy
  github: https://github.com/cbrwvy
  site: https://cbrwvy.github.io
```

## Summary

Senior Fullstack-разработчик (Backend-focused) с почти 7 годами коммерческого опыта в PHP / Laravel и продуктовой разработкой собственного продукта компании с живыми пользователями.

Старт в ImageSpark (04.09.2019) стажёром на внутреннем проекте Intranet (сайт и система для сотрудников; формальных грейдов не было, роль определялась задачами). С 2020 — продуктовые проекты. Закрывает цикл: архитектура, код, интеграции, деплой, мониторинг, менторство.

Основной фокус — backend и микросервисы для EdTech. Ядро — CourseEditor. Среди проектов также продуктовый AI Gateway с интеграцией внешних LLM-провайдеров и RAG, а не разработка самих моделей.

В повседневной работе использует AI-инструменты: ассистенты в IDE, LLM для исследования кода, рефакторинга и ускорения рутины — как рабочий инструмент, не как эксперимент.

Основной язык в компании и в продукте — PHP / Laravel. К стеку на Go открыт: языка пока нет в проде, готов освоить на рабочих задачах.

## Target roles

- Senior Backend / роли с архитектурной ответственностью
- AI-платформы, интеграции, высоконагруженные сервисы
- Готов рассматривать стек на Go
- Формат: удалённо

## Skills

- **Languages:** PHP 7.1–8.3, JavaScript, TypeScript
- **Backend:** Laravel, REST API, Swagger / OpenAPI, Backpack CRUD, JWT / SSO, Bouncer
- **Frontend / Admin:** Vue.js, TypeScript, Blade, Backpack UI, HTML / CSS / JS
- **Databases:** MySQL, PostgreSQL, Redis, MinIO / S3
- **Architecture:** микросервисы, DDD / composer-пакеты, CQRS, Event-driven, мультитенантность, Specification / Strategy / Factory / Pipeline, xAPI / LRS
- **Testing:** TDD, PHPUnit, integration, E2E
- **DevOps:** AWS, Docker, multi-stage build, Traefik, Zabbix, Sentry, Centrifugo, release management
- **Async:** Temporal, Redis Queues
- **Observability:** Sentry, Zabbix, OpenTelemetry
- **AI:** LLM, RAG, Agents, LiteLLM, prompt-chain engine, SSE streaming, AWS SigV4 / STS, HMAC webhooks
- **Payments:** YooKassa, CloudPayments, Stripe, PayPal, RoboKassa
- **Process:** GitLab, YouTrack, Redmine, Notion, Scrum / Kanban, code review, mentoring, рефакторинг легаси без остановки фич

## Highlights

- CourseEditor — собственный EdTech-продукт с пользователями; главный backend / архитектор ядра из 14 сервисов
- AI Gateway (G-AI-TEWAY) спроектирован и выведен в прод с нуля
- Zero-downtime миграция домена пользователей (~7000) в отдельный сервис id
- 4 проекта в проде: самостоятельный деплой и мониторинг (Zabbix)

## Timeline

| Period | What |
|---|---|
| 2014–2018 | УлГТУ, прикладная информатика в экономике (высшее) |
| 2017 / 2018 | Практика, ООО «СимбирСофт», два потока курсов повышения квалификации |
| 2019 | Geekbrains: HTML / CSS, PHP, JavaScript (начальный уровень) |
| 2019-09-04 | ImageSpark, стажёр, внутренний проект Intranet |
| 2020 | Переход на CourseEditor и другие продукты компании |
| 2020–2026 | Архитектура и код, AI Gateway / RAG, микросервисы, платежи, деплой и Zabbix: CourseEditor, G-AI-TEWAY, PaLMS, Any2text, kadrcentr, vshgu |
| 2021–2026 | Менторство стажёров, код-ревью, декомпозиция эпиков, оценка сроков, встречи с заказчиками |
| 2026-07-23 | Завершение в ImageSpark; открыт к предложениям (Senior Backend, архитектура, интеграции, удалённо) |

## Projects

### CourseEditor — EdTech, главный backend / архитектор

Собственный продукт компании с живыми пользователями. PHP 8.3, Laravel 11, MySQL, Redis, Docker + Traefik, Centrifugo, JWT, FFmpeg, Bouncer, Sentry, YooKassa / CloudPayments, xAPI / LRS.

- Ядро платформы из 14 сервисов: курсы, auth, id, disk, тренажёры, ce-auth и id
- Вынес домен пользователей в отдельный сервис id: zero-downtime миграция (~7000 пользователей), окно 1–2 часа
- Платёжный контур: идемпотентная YooKassa и виджет CloudPayments в одном интерфейсе после разделения флоу
- Team / Workspace: мультитенантность, RBAC + лимиты тарифа, feature flags для мультибренда
- Контракт с AI Gateway: responseType → route → insertion для фронта и бэка, Guzzle
- Экспорт курсов: Composer-пакет php-scorm-packager, FFmpeg-пайплайн видео, Docker multi-stage со вшитым плеером в артефакт бэка
- Deadlock под нагрузкой на course_items / лонгридах: нашёл в Sentry, выровнял порядок блокировок в транзакциях
- xAPI / LRS слоями-декораторами, SSO между поддоменами, JWT между сервисами; сам вёл релизы и Zabbix без постоянного devops

### G-AI-TEWAY — AI Gateway, архитектор

Единая точка интеграции внешних LLM-провайдеров и RAG. PHP / Laravel, MySQL, Redis, MinIO / S3, LiteLLM, Keycloak, Backpack, Guzzle.

- RAG-пайплайн: чанкинг, эмбеддинги, retrieval, параллельный rollout со старыми эндпоинтами
- Движок цепочек моделей с шаблонизацией промптов для сценариев «тема → лонгрид», «текст → картинка»
- AWS SigV4 + STS вручную для MinIO / S3 без AWS SDK; двухуровневый fallback между провайдерами
- Изоляция биллинга через LiteLLM, real-time метрики в Redis, HMAC-подписанные вебхуки
- DB-driven реестр AI-моделей с админкой: подключение провайдера без редеплоя

### Any2text — SaaS транскрибации, деплой с нуля

PHP / Laravel, Temporal, Redis Queues, Socialite, l5-swagger, Stripe / PayPal / RoboKassa.

- Очереди Redis по доменам (transcode / payments); workflow через Temporal (saga)
- Socialite: 7 провайдеров авторизации; платёжные интеграции
- REST API с автодокументацией, UTM-трекинг, RapidAPI, внешний ASR (Whisper), 50+ языков
- Самостоятельно вывел проект в прод до появления инфраструктуры релиза, на этапе MVP

### PaLMS (СДО Кадрцентр) — LMS, DDD-пакеты

PHP / Laravel, DDD packages, Specification pattern, Bouncer, Centrifugo, PasswordBroker.

- Сквозная фича: admin обходит tenant-scope (Auth Provider → Service → Roles)
- Расширил Specification pattern; полностью реализовал password reset flow
- Совместное проектирование мультитенантности; синхронизация composer.lock между ~9 пакетами
- Руководство деплоем и мониторингом (Zabbix)

### kadrcentr · vshgu — клиентские форки LMS

PHP / Laravel, CourseEditor API, ETL, RBAC.

- kadrcentr: CourseEditor API, Coursometer, ETL-импорт, ролевая модель
- vshgu: потоки и когорты с лимитами попыток, модуль уведомлений

### Intranet — внутренний проект, 2019

Первый проект в ImageSpark (стажёр): внутренний сайт и система для сотрудников.

## Education

- 2014–2018, Ульяновский государственный технический университет, факультет информационных систем и технологий, прикладная информатика в экономике, высшее
- 2017 / 2018, практика в ООО «СимбирСофт», два потока курсов повышения квалификации
- 2019, Geekbrains: основы HTML / CSS и PHP, JavaScript начальный уровень

## Notes for screening

- Не путать продуктовую AI-инженерию (Gateway, RAG, провайдеры) с обучением моделей.
- Go: интересен, опыта в проде нет; основной стек в компании и в продукте — PHP / Laravel.
- Формат работы: рассматривает удалёнку. Не фиксировать «уже работает удалённо с 2024».
- Авторство: главный backend / архитектор CourseEditor; архитектор G-AI-TEWAY; деплой Any2text с нуля на этапе MVP; не единственный автор всей платформы.
- Процессы: рефакторинг легаси без остановки фич, код-ревью, менторство стажёров и джунов.

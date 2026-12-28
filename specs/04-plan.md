# 04 · План — MIXER

> Статус: утверждён Ником 2026-11-12 (вместе с правками v0.2)

## Архитектура
- Next.js 16, статический экспорт (`out/`), стартер AI-Ready. Шрифт — `@fontsource-variable/unbounded`.
- Контент: `src/content/site.ts` (школа, контакты, флаги), `home.ts` (главная), `materials.ts` («Полезное»).
- Страницы: `/`, `/materials/` (noindex, пока < 3 материалов), `/privacy-policy/`, `/consent/`, 404. Маршруты стартера `/services/`, `/blog/`, `/about/`, `/contacts/` удалены — их нет в spec.
- Игра: `src/components/mix-console.tsx` (Web Audio, SVG), `seven-seg.tsx`; аудио — `public/audio/deck-a.mp3` (LOBODA, 0:00–0:50), `deck-b.mp3` (sidodgi, 0:00–0:36), грузятся после клика.
- Заявки: `lead-form.tsx` → `public/api/lead.php` → Telegram-бот школы; секреты — `www/lead-config.php` на сервере, вне репозитория.
- JSON-LD: WebSite, EducationalOrganization (адрес, geo, hasMap, parentOrganization СТАЯ), Course ×4, FAQPage.

## Хостинг и выкладка
Единственный сайт — https://mixerekb.ru/ на REG.RU. GitHub Actions публикует сборку через deploy-kit в `www/mixerekb.ru/`.

1. Создай ветку `claude/<задача>` от свежей `origin/main` и открой PR через website-publish.
2. Дождись проверки и слияния. При изменении сайта GitHub Actions запускает выкладку. Для PR только с документацией и сценариями CI загрузку пропускаем.
3. Проверь TLS, заголовки страницы, canonical, разрешение индексации и карту сайта через `verify-prod.yml`.

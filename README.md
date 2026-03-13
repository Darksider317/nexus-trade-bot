# nexus-trade-bot

[![CI](https://github.com/Darksider317/nexus-trade-bot/actions/workflows/ci.yml/badge.svg)](https://github.com/Darksider317/nexus-trade-bot/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)

TypeScript/npm бот для стратегии массовой покупки дешёвых исходов на Polymarket.

Публичный репозиторий: [github.com/Darksider317/nexus-trade-bot](https://github.com/Darksider317/nexus-trade-bot)

## Риск и ограничения

- Стратегия очень рискованная: даже при большом количестве ставок можно быстро уйти в минус.
- `--live` включайте только после нескольких dry-run прогонов.
- Учитывайте комиссии, проскальзывание, лимиты API и юридические ограничения в вашей стране.
- Проект не является финансовой рекомендацией и не аффилирован с Polymarket.

## Что делает бот

1. Сканирует активные рынки через Gamma API.
2. Отбирает исходы в диапазоне цен `minPrice..maxPrice`.
3. Фильтрует рынки по ликвидности.
4. Строит план из множества мелких ордеров с лимитами риска.
5. В `dry` режиме только логирует сделки, в `live` отправляет лимитные BUY ордера в CLOB.

## Стек

- Node.js 20+
- TypeScript
- `@polymarket/clob-client`
- `zod` для валидации конфига
- `pino` для структурных логов

## Установка

```bash
npm install
```

## Быстрый старт

```bash
npm install
copy .env.example .env
npm run check
npm run bot:dry -- --pages 1 --page-size 50 --max-orders-per-run 5 --max-total-notional 25
```

## Настройка

1. Можно работать полностью через UI и не трогать `.env`.
2. Если хотите использовать `.env`, скопируйте `.env.example` в `.env` и заполните:

```env
POLY_PRIVATE_KEY=0x...
POLY_FUNDER=0x...
POLY_SIGNATURE_TYPE=1
POLY_CHAIN_ID=137
```

## Команды

- Dry-run (по умолчанию, без реальных ордеров):

```bash
npm run bot:dry -- --pages 1 --page-size 50 --max-orders-per-run 5 --max-total-notional 25
```

- Live (реальные ордера):

```bash
npm run bot:live -- --pages 1 --page-size 50 --max-orders-per-run 5 --max-total-notional 25
```

- Циклический режим (каждые 60 секунд):

```bash
npm run bot:dry -- --poll-seconds 60
```

- Web-интерфейс (dashboard):

```bash
npm run ui
```

После запуска откройте `http://localhost:3210`.

- Проверка типизации:

```bash
npm run check
```

- Сборка:

```bash
npm run build
```

- Запуск собранного UI-сервера:

```bash
npm run start:ui
```

## Параметры CLI

- `--live`: отправлять реальные ордера.
- `--min-price`: минимальная цена исхода.
- `--max-price`: максимальная цена исхода.
- `--order-notional`: размер одного ордера в USDC.
- `--max-total-notional`: общий бюджет за запуск.
- `--max-orders-per-run`: максимум ордеров за проход.
- `--max-orders-per-event`: лимит концентрации на одно событие.
- `--min-liquidity`: минимальная ликвидность рынка.
- `--page-size`: размер страницы Gamma API.
- `--pages`: сколько страниц сканировать.
- `--poll-seconds`: 0 для single-run, иначе интервальный цикл.
- `--seed`: seed для детерминированной сортировки.

## Интерфейс

Dashboard умеет:

1. Редактировать параметры стратегии (цены, ликвидность, лимиты).
2. Сохранять параметры и ключи в локальный файл `.ui-settings.json`.
3. Запускать `dry` и `live` сессию из браузера.
4. Запускать loop режим через `pollSeconds > 0`.
5. Останавливать активный процесс кнопкой `Stop`.
6. Стримить логи в реальном времени (SSE).

API (локально):

- `GET /api/defaults` — эффективный конфиг (`.ui-settings.json` + `.env` + дефолты).
- `GET /api/settings` — текущие сохранённые настройки UI.
- `POST /api/settings` — сохранить настройки UI в `.ui-settings.json`.
- `GET /api/state` — текущее состояние раннера + буфер логов.
- `GET /api/events` — live stream состояния и логов.
- `POST /api/run` — запуск с параметрами.
- `POST /api/stop` — остановка активного раннера.

## Переменные окружения

- Polymarket:
  - `POLY_HOST`
  - `POLY_GAMMA_HOST`
  - `POLY_PRIVATE_KEY` (live)
  - `POLY_FUNDER` (live)
  - `POLY_SIGNATURE_TYPE`
  - `POLY_CHAIN_ID`
- Бот (дефолты для CLI):
  - `BOT_MIN_PRICE`
  - `BOT_MAX_PRICE`
  - `BOT_ORDER_NOTIONAL`
  - `BOT_MAX_TOTAL_NOTIONAL`
  - `BOT_MAX_ORDERS_PER_RUN`
  - `BOT_MAX_ORDERS_PER_EVENT`
  - `BOT_MIN_LIQUIDITY`
  - `BOT_PAGE_SIZE`
  - `BOT_PAGES`
  - `BOT_POLL_SECONDS`
  - `BOT_SEED`

## GitHub Actions

Workflow `CI` автоматически запускается на `push` в `main` и на каждом `pull_request`:

- `npm ci`
- `npm run check`
- `npm run build`

## Лицензия

MIT, файл [LICENSE](./LICENSE).

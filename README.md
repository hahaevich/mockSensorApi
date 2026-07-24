# Mock Sensor API

Имитация API логистической платформы для тестирования Chainlink Functions.

---

## Назначение

Отдаёт данные с IoT-датчиков грузовиков (температура, влажность, пломба, задержка) в формате JSON. Используется оракулом `ConditionOracle` для проверки условий перевозки.

---

## Установка

```bash

bun install

```

---

## Запуск

```bash

bun server.ts

```

Сервер запустится на http://localhost:3000.

---

## Публичный доступ (ngrok)

```bash

ngrok http 3000

```

Полученный url подставить в home_work_5/script/condition-check.js 

---

## Эндпоинт

GET /v1/sensors/:id/conditions

---

## Пример запроса

```bash

curl https://abc123.ngrok-free.dev/v1/sensors/sensor-001/conditions

```

---

## Пример ответа

```json
{
  "maxTempRecorded": 4,
  "minTempRecorded": 2,
  "maxHumidityRecorded": 60,
  "sealBroken": false,
  "delayHours": 1
}

```

---

## Тестовые датчики

```text

┌────────────┬──────────────────────────────────────────────────┐
│ ID         │ Описание                                         │
├────────────┼──────────────────────────────────────────────────┤
│ sensor-001 │ Нормальная доставка                              │
│ sensor-002 │ Превышена температура, влажность, пломба сорвана │
│ sensor-003 │ Идеальная доставка, без задержек                 │
└────────────┴──────────────────────────────────────────────────┘

```

---

## Технологии

Bun — JavaScript/TypeScript runtime
Встроенный HTTP-сервер (Bun.serve)
Ngrok — проброс локального порта в интернет

---

## Лицензия

UNLICENSED

---
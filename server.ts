/**
 * Mock Sensor API — имитация API логистической платформы
 *
 * @notice Отдаёт данные с IoT-датчиков грузовиков для Chainlink Functions.
 *         Используется для тестирования ConditionOracle без реального API.
 *
 * @dev Данные хранятся в памяти (в реальном проекте — база данных).
 *      Формат ответа соответствует тому, что ожидает Chainlink Functions:
 *      - maxTempRecorded / minTempRecorded — границы температуры
 *      - maxHumidityRecorded — максимальная влажность
 *      - sealBroken — была ли вскрыта пломба
 *      - delayHours — задержка доставки в часах
 *
 *      Для добавления нового датчика: добавить запись в sensorData.
 */

// Хранилище "показаний датчиков" (в памяти)
// Ключ — ID датчика (например, "sensor-001")
// Значение — данные с датчика за время перевозки
const sensorData: Record<string, {
    maxTemp: number;    // максимальная температура за перевозку
    minTemp: number;    // минимальная температура за перевозку
    humidity: number;   // максимальная влажность (%)
    sealOk: boolean;    // цела ли пломба
    delay: number;      // задержка доставки (часы)
}> = {
    // Нормальная доставка — все условия соблюдены
    "sensor-001": {
        maxTemp: 4,
        minTemp: 2,
        humidity: 60,
        sealOk: true,
        delay: 1,
    },

    // Нарушение: превышена температура и влажность, пломба сорвана
    "sensor-002": {
        maxTemp: 10,
        minTemp: -5,
        humidity: 90,
        sealOk: false,
        delay: 5,
    },

    // Идеальная доставка — всё в норме, без задержек
    "sensor-003": {
        maxTemp: 3,
        minTemp: 1,
        humidity: 55,
        sealOk: true,
        delay: 0,
    },
};

/**
 * Обработчик HTTP-запросов
 *
 * Единственный эндпоинт:
 *   GET /v1/sensors/:id/conditions
 *
 * Возвращает JSON с данными датчика или 404 если датчик не найден.
 *
 * Пример ответа:
 * {
 *   "maxTempRecorded": 4,
 *   "minTempRecorded": 2,
 *   "maxHumidityRecorded": 60,
 *   "sealBroken": false,
 *   "delayHours": 1
 * }
 */
const server = Bun.serve({
    port: 3000,
    fetch(req) {
        const url = new URL(req.url);
        const pathParts = url.pathname.split('/');

        // Проверяем, что путь соответствует /v1/sensors/:id/conditions
        if (
            pathParts[1] === 'v1' &&
            pathParts[2] === 'sensors' &&
            pathParts[4] === 'conditions'
        ) {
            const sensorId = pathParts[3];
            const data = sensorData[sensorId];

            // Датчик не найден — 404
            if (!data) {
                return Response.json(
                    { error: 'Sensor not found' },
                    { status: 404 }
                );
            }

            // Возвращаем данные в формате, ожидаемом Chainlink Functions
            return Response.json({
                maxTempRecorded: data.maxTemp,
                minTempRecorded: data.minTemp,
                maxHumidityRecorded: data.humidity,
                sealBroken: !data.sealOk,       // инвертируем: sealOk → sealBroken
                delayHours: data.delay,
            });
        }

        // Всё остальное — 404
        return new Response('Not found', { status: 404 });
    },
});

console.log(`Mock sensor API running on http://localhost:${server.port}`);
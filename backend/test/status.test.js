import test from 'node:test';
import assert from 'node:assert/strict';
import {buildApp} from '../app.js';


test('GET /api/status возвращает 200', async () => {
    const app = buildApp();

    try {
        const response = await app.inject({
            method: "GET",
            url: '/api/status'
        });
        assert.equal(response.statusCode, 200);

        const body = response.json();
        assert.deepEqual(body, {
            status: 'ок',
            message: 'Сервер работает'
        })
    } finally{
        await app.close();
    }
})
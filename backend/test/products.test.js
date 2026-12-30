import test from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../app.js';


test('GET /api/products возвращает список', async () => {
    const app = buildApp();

    try{
        const response = await app.inject({
            method: 'GET',
            url: '/api/products'
        });
        assert.equal(response.statusCode, 200);

        const body = response.json();
        assert.deepEqual(Array.isArray(body), true);
    } finally{
        await app.close();
    }
})

test('GET /api/products?brand=Apple возваращает список с брендом Apple', async () => {
    const app = buildApp();

    try{
        const response = await app.inject({
            method: 'GET',
            url: '/api/products?brand=Apple'
        })
        assert.equal(response.statusCode, 200);

        const body = response.json();
        assert.equal(Array.isArray(body), true);
        assert.equal(body[0].brand, 'Apple');

        assert.ok(body.length > 0);

        const allApple = body.every(p => p.brand === 'Apple');  
        assert.equal(allApple, true);
    } finally{
        await app.close();
    }
}) 

test('GET /api/products/999 возвращает 404', async () => {
    const app = buildApp();

    try{
        const response = await app.inject({
            method: 'GET',
            url: '/api/products/999'
        })
        assert.equal(response.statusCode, 404);

        const body = response.json();
        assert.deepEqual(body, {
            error: 'Продукт не найден'
        });
    } finally {
        await app.close();
    }
})

test('GET /api/products?minPrice=90000&maxPrice=1000 возвращает 400 при minPrice > maxPrice', async () => {
    const app = buildApp();

    try{
        const response = await app.inject({
            method: 'GET',
            url: '/api/products?minPrice=90000&maxPrice=1000'
        })
        assert.equal(response.statusCode, 400);

        const body = response.json();
        assert.deepEqual(body, {
            "error": "Минимальная цена не может быть больше максимальной"
        })
    } finally{
        await app.close();
    }
})
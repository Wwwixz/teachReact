import Fastify from 'fastify';
import products from '../src/data/products.json' with { type: 'json' };


const app = Fastify({ logger: true });


app.get('/api/status', async (request, reply) => {
    return {
        status: 'ок',
        message: 'Сервер работает',
    }
})

app.get('/api/products', async (request, reply) => {
    const brand = request.query.brand;
    const search = request.query.search;
    const rawMaxPrice = request.query.maxPrice;
    const rawMinPrice = request.query.minPrice;

    let result = products;

    if (brand) {
        result = result.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
    }
    if (search) {
        result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (rawMaxPrice !== undefined) {
        const maxPrice = Number(rawMaxPrice);

        if (!Number.isFinite(maxPrice) || maxPrice < 0 || rawMaxPrice.trim() === '') {
            return reply.code(400).send({
                error: "Некорректная максимальная цена"
            })
        }

        result = result.filter(p => p.price <= maxPrice);
    }
    if (rawMinPrice !== undefined) {
        const minPrice = Number(rawMinPrice);
        if (!Number.isFinite(minPrice) || minPrice < 0|| rawMinPrice.trim() === '') {
            return reply.code(400).send({
                error: "Некорректная минимальная цена"
            })
        }

        result = result.filter(p => p.price >= minPrice);
    }

    return result;
})

app.get('/api/products/:id', async (request, reply) => {
    const id = Number(request.params.id);
    const product = products.find(p => p.id === id);
    if (!product) {
        return reply.code(404).send({
            error: 'Продукт не найден',
        })
    }
    
    return product;
})

try {
    await app.listen({ port: 3001, host: '0.0.0.0' });
} catch(err) {
    app.log.error(err);
    process.exit(1);
}
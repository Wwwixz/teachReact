import Fastify from 'fastify';
import products from '../src/data/products.json' with { type: 'json' };


const app = Fastify({ logger: true });

// JSON schema
const productQuerySchema = {
    type: 'object',
    properties: {
        brand: {
            type: "string"
        },
        search: {
            type: "string"
        },
        category: {
            type: "string"
        },
        minPrice: {
            type: "number",
            minimum: 0
        },
        maxPrice: {
            type: "number",
            minimum: 0
        },
        sort: {
            type: "string",
            enum: ["price_asc", "price_desc", "rating_asc", "rating_desc"]
        }
    }
}

const productParamsSchema = {
    type: "object",
    properties: {
        id: {
            type: "integer",
            minimum: 1
        }
    },
    required: ['id']
}

app.get('/api/status', async (request, reply) => {
    return {
        status: 'ок',
        message: 'Сервер работает',
    }
})

app.get('/api/products', {
    schema: {
        querystring: productQuerySchema
    }
}, async (request, reply) => {
    const brand = request.query.brand;
    const search = request.query.search;
    const category = request.query.category;
    const maxPrice = request.query.maxPrice;
    const minPrice = request.query.minPrice;
    const sort = request.query.sort;

    let result = products;

    if (brand) {
        result = result.filter(
            p => p.brand.toLowerCase() === brand.toLowerCase()
        );
    }
    if (search) {
        result = result.filter(
            p => p.name.toLowerCase().includes(search.toLowerCase())
        );
    }
    if (category){
        result = result.filter(
            p => p.category.toLowerCase() === category.toLowerCase()
        );
    }

    // Проверка диапащзона
    if (
        minPrice !== undefined &&
        maxPrice !== undefined &&
        minPrice > maxPrice
    ) {
        return reply.code(400).send({
            error: 'Минимальная цена не может быть больше максимальной'
        })
    }

    // Фильтрация по цене
    if (maxPrice !== undefined)
        result = result.filter(p => p.price <= maxPrice);
    
    if (minPrice !== undefined)
        result = result.filter(p => p.price >= minPrice);

    // Сортировка 
        // По цене
    if (sort === "price_asc") // по возрастанию
        result = [...result].sort((a, b) => a.price - b.price);

    if (sort === "price_desc") // по убыванию
        result = [...result].sort((a, b) => b.price - a.price);

        // По рейтингу
    if (sort === "rating_asc") // по возрастанию
        result = [...result].sort((a, b) => a.rating - b.rating);

    if (sort === "rating_desc") // по убыванию
        result = [...result].sort((a, b) => b.rating - a.rating);

    return result;
})

app.get('/api/products/:id', { 
    schema: {
        params: productParamsSchema
    }
}, async (request, reply) => {
    const id = request.params.id;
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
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
    const category = request.query.category;
    const rawMaxPrice = request.query.maxPrice;
    const rawMinPrice = request.query.minPrice;
    const sort = request.query.sort;

    const maxPrice = rawMaxPrice !== undefined
        ? Number(rawMaxPrice)
        : undefined;
    const minPrice = rawMinPrice !== undefined
        ? Number(rawMinPrice)
        : undefined;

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

    // Проверка на корректность цены
    if (rawMaxPrice !== undefined) {
        if (
            typeof rawMaxPrice !== 'string' ||
            !Number.isFinite(maxPrice) || 
            maxPrice < 0 || 
            rawMaxPrice.trim() === ''
        ) {
            return reply.code(400).send({
                error: "Некорректная максимальная цена"
            })
        }
    }

    if (rawMinPrice !== undefined) {
        if (
            typeof rawMinPrice !== 'string' ||
            !Number.isFinite(minPrice) || 
            minPrice < 0|| 
            rawMinPrice.trim() === ''
        ) {
            return reply.code(400).send({
                error: "Некорректная минимальная цена"
            })
        }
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
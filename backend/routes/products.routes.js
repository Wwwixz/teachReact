import {productQuerySchema, productParamsSchema} from '../schemas/products.schema.js';
import { getProductById, getProducts, } from '../services/products.service.js';


export default async function productRoutes(app) {
    // Статус сервера
    app.get('/api/status', async (request, reply) => {
        return{
            "status": "ок",
            "message": "Сервер работает"
        };
    });

    // Обработчик
    app.get('/api/products', {
    schema: {
        querystring: productQuerySchema
    }
}, async (request, reply) => {
    const { minPrice, maxPrice } = request.query;

    if (
        minPrice !== undefined &&
        maxPrice !== undefined &&
        minPrice > maxPrice
    ) {
        return reply.code(400).send({
            error: 'Минимальная цена не может быть больше максимальной'
        });
    }

    return getProducts(request.query);
})

    app.get('/api/products/:id', { 
        schema: {
            params: productParamsSchema
        }
    }, async (request, reply) => {
        const id = request.params.id;
        const product = getProductById(id);
        
        if (!product) {
            return reply.code(404).send({
                error: 'Продукт не найден',
            })
        }
        
        return product;
    })
}


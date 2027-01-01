import {productQuerySchema, productParamsSchema} from '../schemas/products.schema.js';
import {getProductsController, getProductByIdController} from '../controllers/products.controller.js';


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
    }, getProductsController);
    

    app.get('/api/products/:id', { 
        schema: {
            params: productParamsSchema
        }
    }, getProductByIdController);
}


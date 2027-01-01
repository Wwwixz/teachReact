import {getProducts, getProductById} from '../services/products.service.js';


export async function getProductsController(request, reply) {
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
}

export async function getProductByIdController(request, reply) {
    const id = request.params.id;
    const product = getProductById(id);

    if (!product) {
        return reply.code(404).send({
            error: 'Продукт не найден'
        });
    }

    return product;
}
import Fastify from 'fastify';
import productRoutes from './routes/products.routes.js';


const app = Fastify({ logger: true });
await app.register(productRoutes)


try {
    await app.listen({ port: 3001, host: '0.0.0.0' });
} catch(err) {
    app.log.error(err);
    process.exit(1);
}
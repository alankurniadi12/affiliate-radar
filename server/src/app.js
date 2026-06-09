import cors from 'cors';
import express from 'express';
import morgan from 'morgan';

import authRoutes from './routes/auth.routes.js';
import healthRoutes from './routes/health.routes.js';
import internalProductRoutes from './routes/internal-product.routes.js';
import productRoutes from './routes/product.routes.js';
import { globalErrorHandler } from './middlewares/error.middleware.js';
import { notFoundHandler } from './middlewares/not-found.middleware.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/internal', internalProductRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;

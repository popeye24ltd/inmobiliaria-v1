import { onRequest } from 'firebase-functions/v2/https';
import express from 'express';
import cors from 'cors';
import paymentsRouter from './modules/payments/payments.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/payments', paymentsRouter);

// Global Error Handler
app.use(errorHandler);

// Export Cloud Functions v2 endpoint
export const api = onRequest({ cors: true }, app);

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import services from './routes/services.js';
import incidents from './routes/incidents.js';
import { notFound, errorHandler } from './middleware/errors.js';

export const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));
app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({ status: connected ? 'ok' : 'database unavailable' });
});
app.use('/api/services', services);
app.use('/api/incidents', incidents);
app.use(notFound);
app.use(errorHandler);

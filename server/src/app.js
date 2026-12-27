import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import eventRoutes from './routes/eventRoutes.js';
import { logger } from './middleware/logger.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDir = path.resolve(__dirname, '../../client');

const app = express();

app.use(logger);
app.use(express.json());
app.use(express.static(clientDir));

app.use('/api/events', eventRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;

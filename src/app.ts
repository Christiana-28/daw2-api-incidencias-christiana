import express from 'express';
import incidentRoutes from './routes/incident.routes.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/v1/incidents', incidentRoutes);

// Error handling middleware must be last
app.use(errorMiddleware);

export default app;

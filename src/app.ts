import express, {
  type Request,
  type Response,
  type NextFunction,
} from 'express';
import incidentRoutes from './routes/incident.routes.js';

const app = express();

app.use(express.json());

app.get('/health', (_req: Request, res: Response): void => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/v1/incidents', incidentRoutes);

// Error handling middleware (must be last)
app.use(
  (err: Error, _req: Request, res: Response, _next: NextFunction): void => {
    if (err.message === 'An incident with this title already exists') {
      res.status(409).json({ error: err.message });
      return;
    }

    res.status(500).json({ error: 'Internal server error' });
  }
);

export default app;

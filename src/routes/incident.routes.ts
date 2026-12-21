import { Router } from 'express';
import * as incidentController from '../controllers/incident.controller.js';
import { validateIncident } from '../middlewares/validateIncident.js';

const router = Router();

router.get('/', incidentController.getAllIncidents);
router.get('/:id', incidentController.getIncidentById);
router.post('/', validateIncident, incidentController.createIncident);

export default router;

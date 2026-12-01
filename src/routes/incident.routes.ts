import { Router } from 'express';
import * as incidentController from '../controllers/incident.controller.js';

const router = Router();

router.get('/', incidentController.getAllIncidents);
router.get('/:id', incidentController.getIncidentById);
router.post('/', incidentController.createIncident);

export default router;

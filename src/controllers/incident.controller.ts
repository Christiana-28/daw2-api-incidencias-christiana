import type { Request, Response, NextFunction } from 'express';
import * as incidentService from '../services/incident.service.js';

export const getAllIncidents = (_req: Request, res: Response): void => {
  const incidents = incidentService.getAllIncidents();
  res.status(200).json({ data: incidents });
};

export const getIncidentById = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid incident ID' });
    return;
  }

  const incident = incidentService.getIncidentById(id);

  if (!incident) {
    res.status(404).json({ error: 'Incident not found' });
    return;
  }

  res.status(200).json({ data: incident });
};

export const createIncident = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { title, priority } = req.body;

    if (
      typeof title !== 'string' ||
      title.trim().length === 0 ||
      (priority !== 'low' && priority !== 'high')
    ) {
      res.status(400).json({ error: 'Invalid incident data' });
      return;
    }

    const incident = incidentService.createIncident({ title, priority });
    res.status(201).json({ data: incident });
  } catch (error) {
    next(error);
  }
};

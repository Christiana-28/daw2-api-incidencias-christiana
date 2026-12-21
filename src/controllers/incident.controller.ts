import type { Request, Response, NextFunction } from 'express';
import type { CreateIncidentInput } from '../interfaces/incident.interface.js';
import { HttpError } from '../errors/http.error.js';
import * as incidentService from '../services/incident.service.js';

export const getAllIncidents = (
  _req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const incidents = incidentService.getAllIncidents();
    res.status(200).json({ data: incidents });
  } catch (error) {
    next(error);
  }
};

export const getIncidentById = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      next(new HttpError('Invalid incident ID', 400));
      return;
    }

    const incident = incidentService.getIncidentById(id);
    res.status(200).json({ data: incident });
  } catch (error) {
    next(error);
  }
};

export const createIncident = (
  req: Request<Record<string, string>, unknown, CreateIncidentInput>,
  res: Response,
  next: NextFunction
): void => {
  try {
    const incident = incidentService.createIncident(req.body);
    res.status(201).json({ data: incident });
  } catch (error) {
    next(error);
  }
};

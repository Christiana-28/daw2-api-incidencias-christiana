import type {
  CreateIncidentInput,
  IIncident,
} from '../interfaces/incident.interface.js';
import * as incidentRepository from '../repositories/incident.repository.js';
import { HttpError } from '../errors/http.error.js';

export const getAllIncidents = (): IIncident[] => {
  return incidentRepository.findAll();
};

export const getIncidentById = (id: number): IIncident => {
  const incident = incidentRepository.findById(id);

  if (!incident) {
    throw new HttpError('Incident not found', 404);
  }

  return incident;
};

export const createIncident = (input: CreateIncidentInput): IIncident => {
  const title = input.title.trim();

  const existingIncident = incidentRepository
    .findAll()
    .find((incident) => incident.title.toLowerCase() === title.toLowerCase());

  if (existingIncident) {
    throw new HttpError('An incident with this title already exists', 409);
  }

  return incidentRepository.create({
    title,
    priority: input.priority,
  });
};

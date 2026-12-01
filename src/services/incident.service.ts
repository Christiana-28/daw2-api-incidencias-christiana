import type {
  CreateIncidentInput,
  IIncident,
} from '../interfaces/incident.interface.js';
import * as incidentRepository from '../repositories/incident.repository.js';

export const getAllIncidents = (): IIncident[] => {
  return incidentRepository.findAll();
};

export const getIncidentById = (id: number): IIncident | undefined => {
  return incidentRepository.findById(id);
};

export const createIncident = (input: CreateIncidentInput): IIncident => {
  const title = input.title.trim();

  const existingIncident = incidentRepository
    .findAll()
    .find((incident) => incident.title.toLowerCase() === title.toLowerCase());

  if (existingIncident) {
    throw new Error('An incident with this title already exists');
  }

  return incidentRepository.create({
    title,
    priority: input.priority,
  });
};

import type {
  IIncident,
  CreateIncidentInput,
} from '../interfaces/incident.interface.js';

const incidents: IIncident[] = [
  {
    id: 1,
    title: 'Proyector sin señal',
    priority: 'high',
    resolved: false,
  },
  {
    id: 2,
    title: 'Ratón sustituido',
    priority: 'low',
    resolved: true,
  },
];

let nextId = 3;

export const findAll = (): IIncident[] => {
  return incidents;
};

export const findById = (id: number): IIncident | undefined => {
  return incidents.find((incident) => incident.id === id);
};

export const create = (input: CreateIncidentInput): IIncident => {
  const newIncident: IIncident = {
    id: nextId++,
    title: input.title,
    priority: input.priority,
    resolved: false,
  };

  incidents.push(newIncident);
  return newIncident;
};

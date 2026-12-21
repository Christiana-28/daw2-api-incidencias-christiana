import Joi from 'joi';
import type { CreateIncidentInput } from '../interfaces/incident.interface.js';

export const createIncidentSchema = Joi.object<CreateIncidentInput>({
  title: Joi.string().trim().min(1).required().messages({
    'string.empty': 'Title cannot be empty',
    'any.required': 'Title is required',
  }),

  priority: Joi.string().valid('low', 'high').required().messages({
    'any.only': 'Priority must be low or high',
    'any.required': 'Priority is required',
  }),
});

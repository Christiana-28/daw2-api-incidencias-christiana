import type { Request, Response, NextFunction } from 'express';
import { createIncidentSchema } from '../validators/incident.schema.js';
import { HttpError } from '../errors/http.error.js';

export const validateIncident = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const validation = createIncidentSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (validation.error) {
    next(
      new HttpError(
        validation.error.details.map((detail) => detail.message).join(', '),
        400
      )
    );
    return;
  }

  req.body = validation.value;
  next();
};

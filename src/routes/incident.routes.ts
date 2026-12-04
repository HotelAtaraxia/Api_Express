import { Router } from 'express';
import { IncidentController } from '../controllers/incident.controller';
import {
  validateIncidentIdParameter,
  validateIncidentPayload,
  validateIncidentQuery,
  validateIncidentStatus
} from '../middlewares/validateIncident.middleware';

import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Todas las rutas requieren autenticación.
router.use(authenticate);

// Reportar incidente: ADMIN, GUARDA e INSTRUCTOR.
router.post(
  '/',
  authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'),
  validateIncidentPayload,
  IncidentController.createIncident
);

// Consultar todos los incidentes: todos los roles.
router.get(
  '/',
  authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'),
  validateIncidentQuery,
  IncidentController.getAllIncidents
);

// Consultar incidente por ID: todos los roles.
router.get(
  '/:id',
  authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'),
  validateIncidentIdParameter,
  IncidentController.getIncidentById
);

// Cambiar estado del incidente: solo ADMIN y GUARDA.
router.patch(
  '/:id/status',
  authorize('ADMIN', 'GUARDA'),
  validateIncidentIdParameter,
  validateIncidentStatus,
  IncidentController.changeIncidentStatus
);

export default router;
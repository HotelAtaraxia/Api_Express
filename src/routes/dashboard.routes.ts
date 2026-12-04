import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { validateDashboardRoomIdParameter } from '../middlewares/validateDashboard.middleware';

import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Todas las rutas requieren autenticación.
router.use(authenticate);

// Consultar resumen: ADMIN, GUARDA e INSTRUCTOR.
router.get(
  '/summary',
  authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'),
  DashboardController.getSummary
);

// Consultar detalle de ambiente: ADMIN, GUARDA e INSTRUCTOR.
router.get(
  '/rooms/:id',
  authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'),
  validateDashboardRoomIdParameter,
  DashboardController.getRoomDetail
);

// Consultar incidentes: solo ADMIN y GUARDA.
router.get(
  '/incidents',
  authorize('ADMIN', 'GUARDA'),
  DashboardController.getIncidents
);

export default router;
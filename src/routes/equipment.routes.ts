
import { Router } from 'express';
import { EquipmentController } from '../controllers/equipment.controller';
import {
  validateEquipmentIdParameter,
  validateEquipmentMove,
  validateEquipmentPayload,
  validateEquipmentQuery,
  validateEquipmentStatus,
  validateEquipmentUpdate
} from '../middlewares/validateEquipment.middleware';

import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Todas las rutas requieren autenticación.
router.use(authenticate);

// Consultar todos los equipos: ADMIN, GUARDA e INSTRUCTOR.
router.get(
  '/',
  authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'),
  validateEquipmentQuery,
  EquipmentController.getAllEquipment
);

// Consultar un equipo por ID: todos los roles.
router.get(
  '/:id',
  authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'),
  validateEquipmentIdParameter,
  EquipmentController.getEquipmentById
);

// Crear equipo: solo ADMIN.
router.post(
  '/',
  authorize('ADMIN'),
  validateEquipmentPayload,
  EquipmentController.createEquipment
);

// Actualizar equipo: solo ADMIN.
router.patch(
  '/:id',
  authorize('ADMIN'),
  validateEquipmentIdParameter,
  validateEquipmentUpdate,
  EquipmentController.updateEquipment
);

// Trasladar equipo: ADMIN y GUARDA.
router.patch(
  '/:id/move',
  authorize('ADMIN', 'GUARDA'),
  validateEquipmentIdParameter,
  validateEquipmentMove,
  EquipmentController.moveEquipment
);

// Cambiar estado del equipo: ADMIN y GUARDA.
router.patch(
  '/:id/status',
  authorize('ADMIN', 'GUARDA'),
  validateEquipmentIdParameter,
  validateEquipmentStatus,
  EquipmentController.setEquipmentStatus
);

export default router;

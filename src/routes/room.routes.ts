import { Router } from 'express';
import { RoomController } from '../controllers/room.controller';
import {
  validateRoomIdParameter,
  validateRoomPayload,
  validateRoomQuery,
  validateRoomStatus,
  validateRoomUpdate
} from '../middlewares/validateRoom.middleware';

import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Todas las rutas requieren autenticación.
router.use(authenticate);

router.get(
  '/',
  authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'),
  validateRoomQuery,
  RoomController.getAllRooms
);

router.get(
  '/:id',
  authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'),
  validateRoomIdParameter,
  RoomController.getRoomById
);

router.post(
  '/',
  authorize('ADMIN'),
  validateRoomPayload,
  RoomController.createRoom
);

router.patch(
  '/:id',
  authorize('ADMIN'),
  validateRoomIdParameter,
  validateRoomUpdate,
  RoomController.updateRoom
);

router.patch(
  '/:id/status',
  authorize('ADMIN'),
  validateRoomIdParameter,
  validateRoomStatus,
  RoomController.setRoomStatus
);

export default router;
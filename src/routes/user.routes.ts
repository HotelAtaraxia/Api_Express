import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import {
  validateUserActive,
  validateUserIdParameter,
  validateUserPayload,
  validateUserQuery,
  validateUserUpdate
} from '../middlewares/validateUser.middleware';

import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Protección general: requiere iniciar sesión y tener rol ADMIN.
router.use(authenticate, authorize('ADMIN'));

// Crear usuario
router.post('/', validateUserPayload, UserController.createUser);

// Consultar todos los usuarios
router.get('/', validateUserQuery, UserController.getAllUsers);

// Consultar usuario por ID
router.get('/:id', validateUserIdParameter, UserController.getUserById);

// Actualizar usuario
router.patch('/:id', validateUserIdParameter, validateUserUpdate, UserController.updateUser);

// Activar o desactivar usuario
router.patch('/:id/active', validateUserIdParameter, validateUserActive, UserController.setUserActive);

export default router;
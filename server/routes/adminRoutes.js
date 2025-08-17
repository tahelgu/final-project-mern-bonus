import { Router } from 'express';
import { auth, adminOnly } from '../middleware/auth.js';
import { listUsers, updateUserRole, deleteUser, favoritesStats } from '../controllers/adminController.js';

const router = Router();

router.use(auth, adminOnly);

router.get('/users', listUsers);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);
router.get('/favorites-stats', favoritesStats);

export default router;

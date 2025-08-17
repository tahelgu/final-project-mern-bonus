import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { getProfile, updateProfile, uploadAvatar, upload } from '../controllers/userController.js';

const router = Router();

router.use(auth);
router.get('/me', getProfile);
router.put('/me', updateProfile);
router.post('/me/avatar', upload.single('avatar'), uploadAvatar);

export default router;

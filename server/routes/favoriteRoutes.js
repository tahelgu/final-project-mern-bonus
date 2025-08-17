import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { toggleFavorite, listFavorites, removeFavorite } from '../controllers/favoriteController.js';

const router = Router();

router.get('/', auth, listFavorites);
router.post('/:itemId', auth, toggleFavorite);
router.delete('/:itemId', auth, removeFavorite);

export default router;

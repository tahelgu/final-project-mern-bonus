import { Router } from 'express';
import { auth, adminOnly } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { itemSchema, createItem, updateItem, deleteItem, getItem, listItems } from '../controllers/itemController.js';

const router = Router();

router.get('/', listItems);
router.get('/:id', getItem);
router.post('/', auth, adminOnly, validate(itemSchema), createItem);
router.put('/:id', auth, adminOnly, validate(itemSchema), updateItem);
router.delete('/:id', auth, adminOnly, deleteItem);

export default router;

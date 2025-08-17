import Joi from 'joi';
import Item from '../models/Item.js';

export const itemSchema = Joi.object({
  title: Joi.string().min(2).max(100).required(),
  description: Joi.string().min(10).max(1000).required(),
  imageUrl: Joi.string().uri().required(),
  category: Joi.string().min(2).max(50).required(),
  price: Joi.number().min(0).default(0),
  stock: Joi.number().min(0).default(0)
});

export const createItem = async (req, res) => {
  const item = await Item.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(item);
};

export const updateItem = async (req, res) => {
  const { id } = req.params;
  const updated = await Item.findByIdAndUpdate(id, req.body, { new: true });
  if (!updated) return res.status(404).json({ error: 'Item not found' });
  res.json(updated);
};

export const deleteItem = async (req, res) => {
  const { id } = req.params;
  const deleted = await Item.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ error: 'Item not found' });
  res.json({ success: true });
};

export const getItem = async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
};

export const listItems = async (req, res) => {
  const { q = '', category = '' } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  const items = await Item.find(filter).sort({ createdAt: -1 });
  res.json(items);
};

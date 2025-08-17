import User from '../models/User.js';
import Item from '../models/Item.js';

export const toggleFavorite = async (req, res) => {
  const { itemId } = req.params;
  const item = await Item.findById(itemId);
  if (!item) return res.status(404).json({ error: 'Item not found' });

  const user = await User.findById(req.user._id);
  const idx = user.favorites.findIndex(f => f.toString() == itemId);
  if (idx >= 0) {
    user.favorites.splice(idx, 1);
  } else {
    user.favorites.push(itemId);
  }
  await user.save();
  res.json({ favorites: user.favorites });
};

export const listFavorites = async (req, res) => {
  const user = await User.findById(req.user._id).populate('favorites');
  res.json({ favorites: user.favorites || [] });
};

export const removeFavorite = async (req, res) => {
  const { itemId } = req.params;
  const user = await User.findById(req.user._id);
  user.favorites = user.favorites.filter(f => f.toString() !== itemId);
  await user.save();
  res.json({ favorites: user.favorites });
};

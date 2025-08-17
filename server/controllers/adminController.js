import User from '../models/User.js';
import Item from '../models/Item.js';

export const listUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

export const updateUserRole = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;
  if (!['user', 'admin'].includes(role)) return res.status(400).json({ error: 'Invalid role' });
  const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select('-password');
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const user = await User.findByIdAndDelete(id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ success: true });
};

export const favoritesStats = async (req, res) => {
  // Aggregate favorite counts per item
  const users = await User.find().select('favorites');
  const counts = new Map();
  users.forEach(u => {
    (u.favorites || []).forEach(f => {
      const key = f.toString();
      counts.set(key, (counts.get(key) || 0) + 1);
    });
  });
  const ids = [...counts.keys()];
  const items = await Item.find({ _id: { $in: ids } });
  const result = items.map(i => ({
    _id: i._id,
    title: i.title,
    category: i.category,
    price: i.price,
    imageUrl: i.imageUrl,
    stock: i.stock,
    favoriteCount: counts.get(i._id.toString()) || 0
  })).sort((a, b) => b.favoriteCount - a.favoriteCount);
  res.json(result);
};

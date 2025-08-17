import Item from '../models/Item.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';

export const seedIfEmpty = async () => {
  const count = await Item.countDocuments();
  if (count > 0) return;

  const adminExists = await User.findOne({ email: 'admin@example.com' });
  if (!adminExists) {
    await User.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: await bcrypt.hash('Admin1234!', 10),
      role: 'admin'
    });
  }

  const items = [
    {
      title: 'Smart Thermometer',
      description: 'Connected home thermometer with fast readings and app sync. Helpful for monitoring family health.',
      imageUrl: 'https://picsum.photos/id/1010/600/400',
      category: 'Health',
      price: 129,
      stock: 12
    },
    {
      title: 'Wireless Headphones',
      description: 'Over-ear Bluetooth headphones with noise isolation and 30h battery. Great for work and study.',
      imageUrl: 'https://picsum.photos/id/1027/600/400',
      category: 'Audio',
      price: 299,
      stock: 0
    },
    {
      title: 'Stainless Steel Water Bottle',
      description: 'Vacuum insulated bottle keeps drinks cold for 24h or hot for 12h. Durable and eco-friendly.',
      imageUrl: 'https://picsum.photos/id/1080/600/400',
      category: 'Outdoors',
      price: 79,
      stock: 50
    },
    {
      title: 'Minimalist Backpack',
      description: 'Lightweight, water-resistant backpack suitable for commuting and short trips with a padded laptop sleeve.',
      imageUrl: 'https://picsum.photos/id/1011/600/400',
      category: 'Bags',
      price: 229,
      stock: 7
    },
    {
      title: 'Desk LED Lamp',
      description: 'Adjustable LED desk lamp with eye-caring light and touch controls for brightness and warmth.',
      imageUrl: 'https://picsum.photos/id/1062/600/400',
      category: 'Home',
      price: 149,
      stock: 0
    },
    {
      title: 'Running Shoes',
      description: 'Breathable, cushioned running shoes designed for daily training and comfortable long walks.',
      imageUrl: 'https://picsum.photos/id/21/600/400',
      category: 'Sport',
      price: 349,
      stock: 22
    }
  ];
  await Item.insertMany(items);
  console.log('Seed data inserted');
};

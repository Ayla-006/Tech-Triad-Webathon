require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const MenuItem = require('./models/MenuItem');
const User = require('./models/User');

const menu = [
  { name: 'Zinger Burger', price: 550, category: 'Burgers' },
  { name: 'Beef Burger', price: 650, category: 'Burgers' },
  { name: 'Club Sandwich', price: 500, category: 'Snacks' },
  { name: 'Chicken Karahi', price: 1400, category: 'Mains' },
  { name: 'Biryani', price: 450, category: 'Mains' },
  { name: 'Fries', price: 250, category: 'Snacks' },
  { name: 'Mint Margarita', price: 220, category: 'Drinks' },
  { name: 'Cold Drink', price: 120, category: 'Drinks' },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await MenuItem.deleteMany({});
  await MenuItem.insertMany(menu);
  await User.deleteMany({});
  await User.create({ email: 'owner@demo.com', password: await bcrypt.hash('owner123', 10), role: 'owner' });
await User.create({ email: 'kitchen@demo.com', password: await bcrypt.hash('kitchen123', 10), role: 'kitchen' });
  console.log('Seeded menu and owner (owner@demo.com / owner123)');
  process.exit();
})();
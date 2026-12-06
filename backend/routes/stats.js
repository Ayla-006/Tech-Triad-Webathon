const router = require('express').Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const orders = await Order.find({ createdAt: { $gte: start } });
  const salesToday = orders.reduce((sum, o) => sum + o.total, 0);

  const counts = {};
  orders.forEach((o) =>
    o.items.forEach((i) => {
      counts[i.name] = (counts[i.name] || 0) + i.qty;
    })
  );
  const topDishes = Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  res.json({ ordersToday: orders.length, salesToday, topDishes });
});

module.exports = router;
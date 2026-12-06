const router = require('express').Router();
const Order = require('../models/Order');

router.post('/', async (req, res) => {
  const { table, items } = req.body;
  if (!table || !items || !items.length) {
    return res.status(400).json({ message: 'Table and items are required' });
  }
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const order = await Order.create({ table, items, total });
  res.status(201).json(order);
});

router.get('/', async (req, res) => {
  res.json(await Order.find().sort({ createdAt: -1 }).limit(60));
});

router.patch('/:id/status', async (req, res) => {
  const { status } = req.body;
  if (!['new', 'preparing', 'ready'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

module.exports = router;
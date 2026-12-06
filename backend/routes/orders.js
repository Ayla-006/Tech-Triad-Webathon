const router = require('express').Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth');

// customer places an order (public)
router.post('/', async (req, res) => {
  const { table, items } = req.body;
  if (!table || !items || !items.length) {
    return res.status(400).json({ message: 'Table and items are required' });
  }
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const order = await Order.create({ table, items, total });
  res.status(201).json(order);
});

// staff only: all orders
router.get('/', auth, async (req, res) => {
  res.json(await Order.find().sort({ createdAt: -1 }).limit(60));
});

// customer tracks their own order (public, needs the order id)
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).select('table items total status createdAt');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch {
    res.status(404).json({ message: 'Order not found' });
  }
});

// staff only: change status
router.patch('/:id/status', auth, async (req, res) => {
  const { status } = req.body;
  if (!['new', 'preparing', 'ready'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

module.exports = router;
const router = require('express').Router();
const MenuItem = require('../models/MenuItem');

router.get('/', async (req, res) => {
  res.json(await MenuItem.find({ available: true }));
});

module.exports = router;
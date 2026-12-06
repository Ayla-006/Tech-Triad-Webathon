const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    table: { type: Number, required: true },
    items: [
      {
        name: String,
        price: Number,
        qty: Number,
      },
    ],
    total: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['new', 'preparing', 'ready'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
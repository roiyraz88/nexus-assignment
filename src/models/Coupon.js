const mongoose = require('mongoose');
const Product = require('./Product');

const couponSchema = new mongoose.Schema({
  cost_price: { type: Number, required: true, min: 0 },
  margin_percentage: { type: Number, required: true, min: 0 },
  minimum_sell_price: { type: Number, required: true },
  is_sold: { type: Boolean, default: false },
  value_type: { type: String, required: true, enum: ['STRING', 'IMAGE'] },
  value: { type: String, required: true },
});

const Coupon = Product.discriminator('COUPON', couponSchema);
module.exports = Coupon;

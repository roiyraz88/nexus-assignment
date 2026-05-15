const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

class ProductRepository {
  findAll(filters = {}) {
    return Product.find(filters);
  }

  findById(id) {
    return Product.findById(id);
  }

  create(data) {
    if (data.type === 'COUPON') {
      return Coupon.create(data);
    }
    throw new Error('Unknown product type');
  }

  update(id, data) {
    return Product.findByIdAndUpdate(id, { $set: data }, { new: true, runValidators: true });
  }

  delete(id) {
    return Product.findByIdAndDelete(id);
  }

  // Atomic: only succeeds if product exists and is not sold
  atomicPurchase(id) {
    return Coupon.findOneAndUpdate(
      { _id: id, is_sold: false },
      { $set: { is_sold: true } },
      { new: true }
    );
  }
}

module.exports = new ProductRepository();

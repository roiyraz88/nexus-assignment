const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const productSchema = new mongoose.Schema(
  {
    _id: { type: String, default: uuidv4 },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    type: { type: String, required: true, enum: ['COUPON'] },
    image_url: { type: String, required: true },
  },
  {
    discriminatorKey: 'type',
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
      },
    },
  }
);

const Product = mongoose.model('Product', productSchema);
module.exports = Product;

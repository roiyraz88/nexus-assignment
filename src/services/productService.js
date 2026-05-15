const productRepository = require('../repositories/productRepository');
const {
  NotFoundError,
  AlreadySoldError,
  PriceTooLowError,
  ValidationError,
} = require('../utils/errors');

class ProductService {
  calculateMinimumSellPrice(costPrice, marginPercentage) {
    return parseFloat((costPrice * (1 + marginPercentage / 100)).toFixed(2));
  }

  getAvailableProducts() {
    return productRepository.findAll({ is_sold: false });
  }

  getAllProducts() {
    return productRepository.findAll();
  }

  async getProductById(id) {
    const product = await productRepository.findById(id);
    if (!product) throw new NotFoundError();
    return product;
  }

  async createProduct(data) {
    const { cost_price, margin_percentage, type } = data;
    if (type !== 'COUPON') throw new ValidationError('Invalid product type');

    const minimum_sell_price = this.calculateMinimumSellPrice(cost_price, margin_percentage);
    return productRepository.create({ ...data, minimum_sell_price });
  }

  async updateProduct(id, data) {
    const product = await productRepository.findById(id);
    if (!product) throw new NotFoundError();

    const updateData = { ...data };

    // Recalculate minimum_sell_price if pricing fields change
    if (data.cost_price !== undefined || data.margin_percentage !== undefined) {
      const newCostPrice = data.cost_price !== undefined ? data.cost_price : product.cost_price;
      const newMargin =
        data.margin_percentage !== undefined ? data.margin_percentage : product.margin_percentage;
      updateData.minimum_sell_price = this.calculateMinimumSellPrice(newCostPrice, newMargin);
    }

    return productRepository.update(id, updateData);
  }

  async deleteProduct(id) {
    const product = await productRepository.findById(id);
    if (!product) throw new NotFoundError();
    return productRepository.delete(id);
  }

  async resellerPurchase(id, resellerPrice) {
    const product = await productRepository.findById(id);
    if (!product) throw new NotFoundError();

    if (resellerPrice < product.minimum_sell_price) {
      throw new PriceTooLowError(product.minimum_sell_price);
    }

    const purchased = await productRepository.atomicPurchase(id);
    if (!purchased) throw new AlreadySoldError();

    return {
      product_id: purchased._id,
      final_price: resellerPrice,
      value_type: purchased.value_type,
      value: purchased.value,
    };
  }

  async customerPurchase(id) {
    const product = await productRepository.findById(id);
    if (!product) throw new NotFoundError();

    const purchased = await productRepository.atomicPurchase(id);
    if (!purchased) throw new AlreadySoldError();

    return {
      product_id: purchased._id,
      final_price: purchased.minimum_sell_price,
      value_type: purchased.value_type,
      value: purchased.value,
    };
  }
}

module.exports = new ProductService();

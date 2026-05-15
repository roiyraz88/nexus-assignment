const productService = require('../services/productService');

const sanitize = (p) => ({
  id: p._id,
  name: p.name,
  description: p.description,
  image_url: p.image_url,
  price: p.minimum_sell_price,
});

const listProducts = async (req, res, next) => {
  try {
    const products = await productService.getAvailableProducts();
    res.json(products.map(sanitize));
  } catch (err) {
    next(err);
  }
};

const purchaseProduct = async (req, res, next) => {
  try {
    const result = await productService.customerPurchase(req.params.productId);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

module.exports = { listProducts, purchaseProduct };

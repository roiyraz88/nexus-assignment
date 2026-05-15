const productService = require('../services/productService');

const listProducts = async (req, res, next) => {
  try {
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (err) {
    next(err);
  }
};

const getProduct = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    res.json(product);
  } catch (err) {
    next(err);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const { name, description, image_url, cost_price, margin_percentage, value_type, value } =
      req.body;
    const product = await productService.createProduct({
      type: 'COUPON',
      name,
      description,
      image_url,
      cost_price: parseFloat(cost_price),
      margin_percentage: parseFloat(margin_percentage),
      value_type,
      value,
    });
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    // Strip server-managed fields from client input
    const { type, minimum_sell_price, is_sold, ...updateData } = req.body;
    if (updateData.cost_price !== undefined)
      updateData.cost_price = parseFloat(updateData.cost_price);
    if (updateData.margin_percentage !== undefined)
      updateData.margin_percentage = parseFloat(updateData.margin_percentage);

    const product = await productService.updateProduct(req.params.id, updateData);
    res.json(product);
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    await productService.deleteProduct(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct };

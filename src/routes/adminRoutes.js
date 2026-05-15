const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/adminController');
const { createCouponRules, handleValidation } = require('../validators/productValidator');

router.use(requireAdminAuth);

router.get('/products', listProducts);
router.get('/products/:id', getProduct);
router.post('/products', createCouponRules, handleValidation, createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

module.exports = router;

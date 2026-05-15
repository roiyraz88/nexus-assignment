const express = require('express');
const router = express.Router();
const { requireResellerAuth } = require('../middleware/authMiddleware');
const { listProducts, getProduct, purchaseProduct } = require('../controllers/resellerController');
const { purchaseRules, handleValidation } = require('../validators/productValidator');

router.use(requireResellerAuth);

router.get('/products', listProducts);
router.get('/products/:productId', getProduct);
router.post('/products/:productId/purchase', purchaseRules, handleValidation, purchaseProduct);

module.exports = router;

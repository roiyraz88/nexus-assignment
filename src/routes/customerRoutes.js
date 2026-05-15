const express = require('express');
const router = express.Router();
const { listProducts, purchaseProduct } = require('../controllers/customerController');

router.get('/products', listProducts);
router.post('/products/:productId/purchase', purchaseProduct);

module.exports = router;

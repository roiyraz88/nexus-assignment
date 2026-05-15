const { body } = require('express-validator');
const { validationResult } = require('express-validator');
const { ValidationError } = require('../utils/errors');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ValidationError(errors.array()[0].msg));
  }
  next();
};

const createCouponRules = [
  body('name').notEmpty().withMessage('name is required'),
  body('image_url').notEmpty().withMessage('image_url is required'),
  body('cost_price').isFloat({ min: 0 }).withMessage('cost_price must be >= 0'),
  body('margin_percentage').isFloat({ min: 0 }).withMessage('margin_percentage must be >= 0'),
  body('value_type').isIn(['STRING', 'IMAGE']).withMessage('value_type must be STRING or IMAGE'),
  body('value').notEmpty().withMessage('value is required'),
];

const purchaseRules = [
  body('reseller_price')
    .isFloat({ min: 0 })
    .withMessage('reseller_price must be a non-negative number'),
];

module.exports = { createCouponRules, purchaseRules, handleValidation };

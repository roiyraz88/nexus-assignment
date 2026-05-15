class AppError extends Error {
  constructor(message, statusCode, errorCode) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Product not found') {
    super(message, 404, 'PRODUCT_NOT_FOUND');
  }
}

class AlreadySoldError extends AppError {
  constructor() {
    super('Product has already been sold', 409, 'PRODUCT_ALREADY_SOLD');
  }
}

class PriceTooLowError extends AppError {
  constructor(minPrice) {
    super(`Reseller price must be at least ${minPrice}`, 400, 'RESELLER_PRICE_TOO_LOW');
  }
}

class UnauthorizedError extends AppError {
  constructor() {
    super('Unauthorized', 401, 'UNAUTHORIZED');
  }
}

class ValidationError extends AppError {
  constructor(message) {
    super(message, 400, 'VALIDATION_ERROR');
  }
}

module.exports = {
  AppError,
  NotFoundError,
  AlreadySoldError,
  PriceTooLowError,
  UnauthorizedError,
  ValidationError,
};

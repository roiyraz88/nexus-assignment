const { AppError } = require('../utils/errors');

const errorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error_code: err.errorCode,
      message: err.message,
    });
  }

  console.error(err);
  res.status(500).json({
    error_code: 'INTERNAL_ERROR',
    message: 'An internal error occurred',
  });
};

module.exports = errorHandler;

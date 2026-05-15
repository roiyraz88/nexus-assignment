const { UnauthorizedError } = require('../utils/errors');

const extractToken = (req) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return null;
  return auth.slice(7);
};

const requireResellerAuth = (req, res, next) => {
  const token = extractToken(req);
  if (!token || token !== process.env.RESELLER_API_TOKEN) {
    return next(new UnauthorizedError());
  }
  next();
};

const requireAdminAuth = (req, res, next) => {
  const token = extractToken(req);
  if (!token || token !== process.env.ADMIN_API_TOKEN) {
    return next(new UnauthorizedError());
  }
  next();
};

module.exports = { requireResellerAuth, requireAdminAuth };

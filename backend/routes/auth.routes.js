const express = require('express');
const router = express.Router();
const { register, login, me } = require('../controllers/auth.controller');
const { authMiddleware } = require('../middleware/auth.middleware');

// Wrap async route handlers to catch errors
const wrapAsync = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch((err) => {
      console.error('Unhandled error in route handler:', err);
      next(err);
    });
  };
};

router.post('/register', wrapAsync(register));
router.post('/login', wrapAsync(login));
router.get('/me', authMiddleware, wrapAsync(me));

module.exports = router;


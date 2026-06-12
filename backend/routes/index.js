const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();

const authRoutes = require('./authRoutes');
const adminRoutes = require('./admin.routes');
const productRoutes = require('./productRoutes');
const categoryRoutes = require('./categoryRoutes');

const publicLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many requests from this IP, please try again later.' },
});

const authLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many login attempts, please try again later.' },
});

const adminLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many admin requests, please try again later.' },
});

router.use('/auth', authLimiter, authRoutes);
router.use('/api/products', publicLimiter, productRoutes);
router.use('/api/categories', publicLimiter, categoryRoutes);
router.use('/api/admin', adminLimiter, adminRoutes);

module.exports = router;

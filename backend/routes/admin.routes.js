const express = require('express');
const router = express.Router();
const Product = require('../models/productModel');
const Category = require('../models/categoryModel');
const { authMiddleware, adminOnly } = require('../src/middleware/auth.middleware');

router.use(authMiddleware, adminOnly);

router.post('/products', async (req, res) => {
    try {
        const category = await Category.findById(req.body.category);
        if (!category) {
            return res.status(400).json({ message: 'Invalid category.' });
        }

        const product = new Product({
            ...req.body,
            category: category._id,
        });
        await product.save();
        await product.populate('category', 'name');
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get('/products', async (req, res) => {
    try {
        const products = await Product.find().populate('category', 'name');
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/products/:id', async (req, res) => {
    try {
        const category = await Category.findById(req.body.category);
        if (!category) {
            return res.status(400).json({ message: 'Invalid category.' });
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {
                ...req.body,
                category: category._id,
            },
            {
                new: true,
                runValidators: true,
            }
        );
        if (!product) {
            return res.status(404).json({ message: 'Product not found.' });
        }
        await product.populate('category', 'name');
        res.status(200).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete('/products/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found.' });
        }
        res.status(200).json({ message: 'Product deleted successfully.' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;

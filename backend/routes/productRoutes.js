const express = require('express');
const router = express.Router();
const Product = require('../models/productModel');
const Category = require('../models/categoryModel');

router.get('/', async (req, res) => {
    try {
        const { category, featured, limit } = req.query;
        const filter = {};

        if (featured === 'true') {
            filter.featured = true;
        }

        if (category && category !== 'All') {
            const categoryDoc = await Category.findOne({ name: category });
            filter.category = categoryDoc ? categoryDoc._id : category;
        }

        let query = Product.find(filter).populate('category', 'name').sort({ createdAt: -1 });
        if (limit) {
            query = query.limit(Number(limit));
        }

        const products = await query;
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/featured', async (req, res) => {
    try {
        const featuredProducts = await Product.find({ featured: true })
            .populate('category', 'name')
            .sort({ createdAt: -1 })
            .limit(3);

        if (featuredProducts.length > 0) {
            return res.status(200).json(featuredProducts);
        }

        const fallbackProducts = await Product.find()
            .populate('category', 'name')
            .sort({ createdAt: -1 })
            .limit(3);

        res.status(200).json(fallbackProducts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

const Product = require('../models/Product');

// Home page
router.get('/', async (req, res, next) => {
    try {
        const products = await Product.find();

        res.render('index', {
            products: products
        });

    } catch (error) {
        next(error);
    }
});

// Product details
router.get('/products/:id', async (req, res, next) => {
    try {
        const id = req.params.id;

        // Check invalid MongoDB ID
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(404).render('404', {
                message: 'Product not found'
            });
        }

        const product = await Product.findById(id);

        // Check if product exists
        if (!product) {
            return res.status(404).render('404', {
                message: 'Product not found'
            });
        }

        res.render('product', {
            product: product
        });

    } catch (error) {
        next(error);
    }
});

module.exports = router;
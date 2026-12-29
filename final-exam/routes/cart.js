const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

const Product = require('../models/Product');

// Maximum quantity according to roll number
const Q = 4;

// Add product to cart
router.post('/add/:id', async (req, res, next) => {

    try {

        const id = req.params.id;

        const qty = Number(req.body.qty ?? 1);

        // Check product ID
        if (!mongoose.isObjectIdOrHexString(id)) {

            req.flash('error', 'Product not found');

            return res.redirect('/');
        }

        const product = await Product.findById(id);

        // Check product existence
        if (!product) {

            req.flash('error', 'Product not found');

            return res.redirect('/');
        }

        // Return to original page
        const backPage = req.body.source === 'product'
            ? '/products/' + id
            : '/';

        // Check stock
        if (product.stock <= 0) {

            req.flash('error', 'Product is out of stock');

            return res.redirect(backPage);
        }

        // Validate quantity
        if (!Number.isInteger(qty) || qty < 1) {

            req.flash('error', 'Please enter a valid quantity');

            return res.redirect(backPage);
        }

        const cart = req.session.cart;

        // Check existing product
        const existingItem = cart.find(
            item => item.productId === product.id
        );

        const currentQty = existingItem
            ? existingItem.qty
            : 0;

        const newQty = currentQty + qty;

        // Check maximum quantity and stock
        const limit = Math.min(Q, product.stock);

        if (newQty > limit) {

            req.flash(
                'error',
                `Maximum allowed quantity for ${product.name} is ${limit}`
            );

            return res.redirect(backPage);
        }

        // Add or update product
        if (existingItem) {

            existingItem.qty = newQty;

        } else {

            cart.push({
                productId: product.id,
                qty: qty
            });

        }

        // Success message
        req.flash(
            'success',
            `${product.name} added to cart`
        );

        res.redirect(backPage);

    } catch (error) {

        next(error);

    }

});

module.exports = router;
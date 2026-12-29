const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

const Product = require('../models/Product');

// Personal numbers
const Q = 4;
const T = 4600;

// Add product to cart
router.post('/add/:id', async (req, res, next) => {

    try {

        const id = req.params.id;
        const qty = Number(req.body.qty ?? 1);

        if (!mongoose.isObjectIdOrHexString(id)) {

            req.flash('error', 'Product not found');

            return res.redirect('/');
        }

        const product = await Product.findById(id);

        if (!product) {

            req.flash('error', 'Product not found');

            return res.redirect('/');
        }

        const backPage = req.body.source === 'product'
            ? '/products/' + id
            : '/';

        if (product.stock <= 0) {

            req.flash('error', 'Product is out of stock');

            return res.redirect(backPage);
        }

        if (!Number.isInteger(qty) || qty < 1) {

            req.flash('error', 'Please enter a valid quantity');

            return res.redirect(backPage);
        }

        const cart = req.session.cart;

        const existingItem = cart.find(
            item => item.productId === product.id
        );

        const currentQty = existingItem
            ? existingItem.qty
            : 0;

        const newQty = currentQty + qty;

        const limit = Math.min(Q, product.stock);

        if (newQty > limit) {

            req.flash(
                'error',
                `Maximum allowed quantity for ${product.name} is ${limit}`
            );

            return res.redirect(backPage);
        }

        if (existingItem) {

            existingItem.qty = newQty;

        } else {

            cart.push({
                productId: product.id,
                qty: qty
            });

        }

        req.flash(
            'success',
            `${product.name} added to cart`
        );

        res.redirect(backPage);

    } catch (error) {

        next(error);

    }

});

// Display cart
router.get('/', async (req, res, next) => {

    try {

        const cart = req.session.cart;

        // Get all product IDs
        const productIds = cart.map(
            item => item.productId
        );

        // Fetch products using one database query
        const products = await Product.find({
            _id: { $in: productIds }
        });

        // Prepare cart items
        const cartItems = cart.map(item => {

            const product = products.find(
                product => product.id === item.productId
            );

            if (!product) {
                return null;
            }

            return {
                productId: product.id,
                name: product.name,
                image: product.image,
                price: product.price,
                qty: item.qty,
                lineTotal: product.price * item.qty
            };

        }).filter(item => item !== null);

        // Calculate subtotal
        const subtotal = cartItems.reduce(
            (total, item) => total + item.lineTotal,
            0
        );

        // Calculate shipping
        const shipping = cartItems.length === 0
            ? 0
            : subtotal >= T ? 0 : 200;

        // Calculate grand total
        const grandTotal = subtotal + shipping;

        // Remaining amount for free shipping
        const remaining = Math.max(T - subtotal, 0);

        // Render cart page
        res.render('cart', {
            cartItems,
            subtotal,
            shipping,
            grandTotal,
            remaining
        });

    } catch (error) {

        next(error);

    }

});

module.exports = router;
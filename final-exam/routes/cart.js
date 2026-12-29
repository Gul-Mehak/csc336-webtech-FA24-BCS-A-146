const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

const Product = require('../models/Product');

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

        const productIds = cart.map(
            item => item.productId
        );

        // Fetch all products in one query
        const products = await Product.find({
            _id: { $in: productIds }
        });

        // Remove deleted products from session
        const validCart = cart.filter(item => {

            return products.some(
                product => product.id === item.productId
            );

        });

        if (validCart.length !== cart.length) {

            req.session.cart = validCart;

            req.flash(
                'error',
                'A product was removed from your cart because it was deleted from the database.'
            );

            return res.redirect('/cart');
        }

        // Prepare cart items
        const cartItems = validCart.map(item => {

            const product = products.find(
                product => product.id === item.productId
            );

            return {
                productId: product.id,
                name: product.name,
                image: product.image,
                price: product.price,
                qty: item.qty,
                lineTotal: product.price * item.qty
            };

        });

        const subtotal = cartItems.reduce(
            (total, item) => total + item.lineTotal,
            0
        );

        const shipping = cartItems.length === 0
            ? 0
            : subtotal >= T ? 0 : 200;

        const grandTotal = subtotal + shipping;

        const remaining = Math.max(T - subtotal, 0);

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

// Update quantity
router.post('/update/:id', async (req, res, next) => {

    try {

        const id = req.params.id;

        const rawQty = req.body.qty;

        const qty = Number(rawQty);

        if (!mongoose.isObjectIdOrHexString(id)) {

            req.flash('error', 'Invalid product ID');

            return res.redirect('/cart');
        }

        if (
            typeof rawQty !== 'string' ||
            rawQty.trim() === '' ||
            !Number.isInteger(qty)
        ) {

            req.flash('error', 'Please enter a valid quantity');

            return res.redirect('/cart');
        }

        const cart = req.session.cart;

        const item = cart.find(
            item => item.productId === id
        );

        if (!item) {

            req.flash('error', 'Product not found in cart');

            return res.redirect('/cart');
        }

        // Remove item if quantity is zero or negative
        if (qty <= 0) {

            req.session.cart = cart.filter(
                item => item.productId !== id
            );

            req.flash('success', 'Product removed from cart');

            return res.redirect('/cart');
        }

        const product = await Product.findById(id);

        // Product deleted from database
        if (!product) {

            req.session.cart = cart.filter(
                item => item.productId !== id
            );

            req.flash(
                'error',
                'Product was deleted and removed from your cart'
            );

            return res.redirect('/cart');
        }

        const limit = Math.min(Q, product.stock);

        if (qty > limit) {

            req.flash(
                'error',
                `Maximum allowed quantity for ${product.name} is ${limit}`
            );

            return res.redirect('/cart');
        }

        item.qty = qty;

        req.flash('success', 'Cart updated successfully');

        res.redirect('/cart');

    } catch (error) {

        next(error);

    }

});

// Remove individual product
router.post('/remove/:id', (req, res) => {

    const id = req.params.id;

    req.session.cart = req.session.cart.filter(
        item => item.productId !== id
    );

    req.flash('success', 'Product removed from cart');

    res.redirect('/cart');

});

// Clear complete cart
router.post('/clear', (req, res) => {

    req.session.cart = [];

    req.flash('success', 'Cart cleared successfully');

    res.redirect('/cart');

});

module.exports = router;
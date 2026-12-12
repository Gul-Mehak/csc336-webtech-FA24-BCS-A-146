const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Place order
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { cart, name, email, phone, address } = req.body;

        if (!Array.isArray(cart) || cart.length === 0) {
            return res.status(400).json({
                message: "Cart is empty or invalid"
            });
        }

        if (!name || !email || !phone || !address) {
            return res.status(400).json({
                message: "All delivery details are required"
            });
        }

        let items = [];
        let total = 0;

        for (const item of cart) {

            if (!item || !Number.isInteger(item.id) ||
                !Number.isInteger(item.quantity) ||
                item.quantity <= 0) {
                return res.status(400).json({
                    message: "Invalid cart item"
                });
            }

            const product = await Product.findOne({
                id: item.id
            });

            if (!product) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            items.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: item.quantity
            });

            total += product.price * item.quantity;
        }

        const order = await Order.create({
            userId: req.userId,
            items,
            total,
            name,
            email,
            phone,
            address
        });

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to place order"
        });
    }
});

module.exports = router;

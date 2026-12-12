const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find().sort({ id: 1 });

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve products"
        });
    }
});

// GET a single product
router.get("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const product = await Product.findOne({ id: id });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve product"
        });
    }
});

module.exports = router;

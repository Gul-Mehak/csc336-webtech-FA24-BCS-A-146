const mongoose = require("mongoose");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const Product = require("./models/Product");
const products = require("../products.json");

async function seedProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected!");

        for (const product of products) {
            await Product.updateOne(
                { id: product.id },
                { $set: product },
                { upsert: true }
            );
        }

        console.log("All products inserted successfully!");

        const count = await Product.countDocuments();

        console.log("Total products in database:", count);

    } catch (error) {
        console.error("Error:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedProducts();

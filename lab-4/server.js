const express = require("express");

const app = express();
const PORT = 3000;

// Allow requests from the HTML page
app.use(function(req, res, next) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    next();
});

// Hardcoded products
const products = [
    { id: 1, name: "Cotton Shirt", price: 2500 },
    { id: 2, name: "Lawn Suit", price: 3000 },
    { id: 3, name: "Khaddar Suit", price: 3500 },
    { id: 4, name: "Silk Dupatta", price: 2000 },
    { id: 5, name: "Chiffon Dress", price: 4000 }
];

// GET API endpoint
app.get("/api/products", function(req, res) {
    res.status(200).json(products);
});

// Start server
app.listen(PORT, function() {
    console.log("Server running at http://localhost:3000");
});
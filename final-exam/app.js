require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();

const productRoutes = require('./routes/products');

// Set EJS as view engine
app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));

// Serve CSS and images
app.use(express.static(path.join(__dirname, 'public')));

// Read form data
app.use(express.urlencoded({ extended: true }));

// Product routes
app.use('/', productRoutes);

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
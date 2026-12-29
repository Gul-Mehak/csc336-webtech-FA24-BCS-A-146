require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

const productRoutes = require('./routes/products');

// View engine
app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Form data
app.use(express.urlencoded({ extended: true }));

// Product routes
app.use('/', productRoutes);

// Handle unknown URLs
app.use((req, res) => {
    res.status(404).render('404', {
        message: 'Page not found'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render('500');
});

// Server port
const PORT = process.env.PORT || 3000;

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    });
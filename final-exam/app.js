require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const session = require('express-session');
const flash = require('connect-flash');

const app = express();

// Import routes
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');

// Import custom middleware
const cartMiddleware = require('./middleware/cartMiddleware');
const requestLogger = require('./middleware/requestLogger');

// View engine
app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));

// Request logger
app.use(requestLogger);

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Read form data
app.use(express.urlencoded({ extended: true }));

// Check session secret
if (!process.env.SESSION_SECRET) {

    console.error('SESSION_SECRET is missing');

    process.exit(1);
}

// Session middleware
app.use(session({

    secret: process.env.SESSION_SECRET,

    resave: false,

    saveUninitialized: false,

    cookie: {

        httpOnly: true,

        sameSite: 'lax',

        maxAge: 60 * 60 * 1000

    }

}));

// Flash middleware
app.use(flash());

// Custom cart middleware
app.use(cartMiddleware);

// Product routes
app.use('/', productRoutes);

// Cart routes
app.use('/cart', cartRoutes);

// Catch-all 404 middleware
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

    res.locals.cartCount ??= 0;

    res.locals.flash ??= {
        success: [],
        error: []
    };

    res.status(500).render('500');

});

// Server port
const PORT = process.env.PORT || 3000;

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)

    .then(() => {

        console.log('Connected to MongoDB');

        app.listen(PORT, () => {

            console.log(
                `Server running on http://localhost:${PORT}`
            );

        });

    })

    .catch((error) => {

        console.error(
            'MongoDB connection failed:',
            error.message
        );

        process.exit(1);

    });
function cartMiddleware(req, res, next) {

    // Initialize cart
    if (!req.session.cart) {
        req.session.cart = [];
    }

    // Calculate total quantity
    res.locals.cartCount = req.session.cart.reduce(
        (total, item) => total + item.qty,
        0
    );

    // Make flash messages available to views
    res.locals.flash = {
        success: req.flash('success'),
        error: req.flash('error')
    };

    next();
}

module.exports = cartMiddleware;
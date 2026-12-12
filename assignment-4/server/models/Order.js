const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    items: [{
        productId: Number,
        name: String,
        price: Number,
        quantity: Number
    }],
    total: {
        type: Number,
        required: true
    },
    name: String,
    email: String,
    phone: String,
    address: String
}, {
    timestamps: true
});

module.exports = mongoose.model("Order", orderSchema);

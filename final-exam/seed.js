require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
    {
        name: 'Printed Lawn Suit',
        price: 2500,
        category: 'Lawn',
        image: '/images/product1.webp',
        description: 'Beautiful printed lawn suit made with soft and breathable fabric for summer.',
        stock: 10
    },

    {
        name: 'Embroidered Kurta',
        price: 3200,
        category: 'Kurti',
        image: '/images/product2.webp',
        description: 'Elegant embroidered kurta suitable for casual gatherings and everyday wear.',
        stock: 8
    },

    {
        name: 'Cotton Shirt',
        price: 1800,
        category: 'Cotton',
        image: '/images/product3.jfif',
        description: 'Comfortable cotton shirt with a simple design for daily wear.',
        stock: 12
    },

    {
        name: 'Printed 2-Piece Suit',
        price: 2800,
        category: 'Lawn',
        image: '/images/product4.jfif',
        description: 'Stylish printed two-piece lawn suit with matching trousers.',
        stock: 6
    },

    {
        name: 'Lawn 3-Piece Suit',
        price: 4500,
        category: 'Lawn',
        image: '/images/product5.jfif',
        description: 'Premium lawn suit with matching trousers and a printed dupatta.',
        stock: 5
    },

    {
        name: 'Casual Kurti',
        price: 1500,
        category: 'Kurti',
        image: '/images/product6.webp',
        description: 'Lightweight casual kurti designed for comfort and everyday styling.',
        stock: 3
    },

    {
        name: 'Embroidered 3-Piece',
        price: 5500,
        category: 'Formal',
        image: '/images/product7.jfif',
        description: 'Elegant embroidered three-piece suit for dinners and special occasions.',
        stock: 7
    },

    {
        name: 'Formal Pret Suit',
        price: 6500,
        category: 'Formal',
        image: '/images/product8.jfif',
        description: 'Premium ready-to-wear formal suit with delicate embroidery.',
        stock: 0
    },

    {
        name: 'Summer Lawn Collection',
        price: 2100,
        category: 'Lawn',
        image: '/images/product1.webp',
        description: 'Soft summer lawn suit featuring a fresh floral print.',
        stock: 9
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('Connected to MongoDB');

        await Product.deleteMany({});

        await Product.insertMany(products);

        console.log('9 products inserted successfully');

    } catch (error) {
        console.error('Seeding failed:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();
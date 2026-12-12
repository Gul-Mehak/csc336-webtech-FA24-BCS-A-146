# ZARIYA - Assignment 4

## Student Information

- Name: Gul Mehak
- Registration Number: FA24-BCS-A-146
- Course: Web Technologies
- Assignment: 04

## Project Overview

ZARIYA is a women's clothing e-commerce website developed
using the same reference site as Assignment 2 (Khaadi).

This assignment extends Assignment 3 by replacing static
JSON-based product retrieval with a real backend and MongoDB
database. It also introduces user registration, login,
authentication, and database-based order placement.

## Technologies Used

- HTML5
- CSS3
- Bootstrap
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- dotenv

## Features

- Dynamic product listing from MongoDB
- Individual product details through REST API
- Shopping cart and quantity management
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected order placement
- Checkout form validation
- Orders linked with registered users
- Custom authentication and request logging middleware
- Appropriate HTTP status codes

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Retrieve all products |
| GET | /api/products/:id | Retrieve a specific product |
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Authenticate a user |
| POST | /api/orders | Place an authenticated order |

The order endpoint requires a valid JWT token in the
Authorization header.

## Database

Database name: zariyaDB

Collections:

- products: Stores product information.
- users: Stores registered users and hashed passwords.
- orders: Stores orders linked with registered users.

The products.json file is retained only for initial database
seeding. The frontend retrieves products through REST APIs.

## How to Run the Project

### 1. Prerequisites

Install Node.js, npm, and MongoDB.

Make sure the local MongoDB server is running.

### 2. Install Dependencies

Open a terminal inside the assignment-4 folder.

Run:

    cd server
    npm install

On Windows PowerShell, npm.cmd install can be used if
npm scripts are restricted.

### 3. Configure Environment Variables

Create a .env file inside the server folder using
.env.example as a reference.

    PORT=3000
    MONGO_URI=mongodb://127.0.0.1:27017/zariyaDB
    JWT_SECRET=your_own_secret_key

Replace the JWT_SECRET placeholder with a strong random
secret. A random secret can be generated using:

    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

### 4. Seed the Database

Run the following command from the server folder:

    node seed.js

This inserts the initial products into MongoDB.

### 5. Start the Server

    node server.js

### 6. Open the Website

Open the following URL in a web browser:

http://localhost:3000

## Authentication and Security

User passwords are hashed using bcrypt before being stored
in MongoDB.

After successful login, a JWT token is generated and stored
in the browser's local storage for this educational project.

The authentication middleware verifies the token before
allowing order placement.

Order prices and totals are calculated on the backend using
product information from the database.

The actual .env file and node_modules folder are excluded
from the GitHub repository.

## HTTP Status Codes

- 200 OK: Successful data retrieval or login.
- 201 Created: Successful registration or order creation.
- 400 Bad Request: Invalid input.
- 401 Unauthorized: Invalid credentials or authentication.
- 404 Not Found: Product not found.
- 500 Internal Server Error: Unexpected server error.

## Reference Website

Same reference site as Assignment 2:

https://pk.khaadi.com/

This project is developed for educational purposes only.

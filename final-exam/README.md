# ZARIYA - Web Technologies Lab Final

## Student Information

- Name: Gul Mehak
- Registration Number: FA24-BCS-146
- Section: A
- Course: Web Technologies (CSC336)
- Instructor: Muhammad Usman Akram
- University: COMSATS University Islamabad, Lahore Campus

## Personal Numbers

- N = 46
- P = (46 % 5) + 8 = 9
- Q = (46 % 5) + 3 = 4
- T = 46 × 100 = 4600

The database contains 9 products. A customer can add a maximum
of 4 units of the same product, depending on available stock.
Shipping costs Rs. 200 and becomes free when the subtotal
reaches Rs. 4600 or more.

## Project Description

ZARIYA is a women's clothing e-commerce website developed
by extending my Assignment 2 project. The original website
layout, navigation, product cards, footer and styling have
been preserved.

The website uses Express and EJS to render pages and MongoDB
to store product information. Customers can view products,
add items to their cart, update quantities and remove items.
The shopping cart is maintained using server-side sessions.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS
- Bootstrap 5
- CSS
- dotenv
- express-session
- connect-flash

## Features

- Dynamic product listing
- Individual product details
- Product stock availability
- Session-based shopping cart
- Add, update and remove cart items
- Clear shopping cart
- Maximum quantity validation
- Automatic shipping calculation
- Free shipping eligibility
- Success and error flash messages
- Cart quantity badge
- Custom request logger
- Custom 404 and 500 error pages
- Handling of deleted products

## How to Run the Project

### Step 1: Prerequisites

Install Node.js and MongoDB Community Server.
Make sure the MongoDB service is running.

### Step 2: Open the Project

Open the final project folder in VS Code and open
the terminal inside it.

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a .env file in the main project folder using
.env.example as a reference.

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/zariya_final
SESSION_SECRET=replace_with_your_own_random_secret
```

Environment variables:

- PORT: Specifies the server port.
- MONGO_URI: Specifies the MongoDB connection string.
- SESSION_SECRET: A private random value used to sign session cookies.

Replace the session secret placeholder with a secure random value.

### Step 5: Seed the Database

```bash
npm run seed
```

This removes existing products from the configured products
collection and inserts exactly 9 products.

The script can be executed multiple times without creating
duplicate products.

### Step 6: Start the Server

```bash
npm start
```

### Step 7: Open the Website

Open the following URL in a browser:

http://localhost:3000

## Application Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | / | Displays all products from MongoDB. |
| GET | /products/:id | Displays details of a selected product. |
| POST | /cart/add/:id | Adds a product to the session cart. |
| GET | /cart | Displays cart items and order summary. |
| POST | /cart/update/:id | Updates the quantity of a cart item. |
| POST | /cart/remove/:id | Removes a selected product from the cart. |
| POST | /cart/clear | Removes all products from the cart. |

Unknown URLs and invalid product IDs return a styled 404 page.
Unexpected server errors return a generic 500 page.

## Files Added or Changed

### Main Project Files

| File | Purpose |
|------|---------|
| app.js | Configures the Express server, middleware, routes and database connection. |
| seed.js | Inserts 9 products into MongoDB. |
| package.json | Contains project dependencies and start and seed scripts. |
| package-lock.json | Records installed dependency versions. |
| .gitignore | Prevents node_modules and .env from being committed. |
| .env.example | Provides sample environment variables. |
| README.md | Contains project documentation and setup instructions. |

### Models

| File | Purpose |
|------|---------|
| models/Product.js | Defines the product schema and validation rules. |

### Routes

| File | Purpose |
|------|---------|
| routes/products.js | Handles the homepage and product detail requests. |
| routes/cart.js | Handles adding, displaying, updating, removing and clearing cart items. |

### Middleware

| File | Purpose |
|------|---------|
| middleware/cartMiddleware.js | Calculates cart count and provides flash messages to views. |
| middleware/requestLogger.js | Logs request method, URL, status code and response time. |

### Views

| File | Purpose |
|------|---------|
| views/index.ejs | Displays products dynamically using an EJS loop. |
| views/product.ejs | Displays individual product information and quantity form. |
| views/cart.ejs | Displays cart items, quantity controls and order summary. |
| views/404.ejs | Displays product and page not found errors. |
| views/500.ejs | Displays a generic server error page. |
| views/partials/header.ejs | Contains shared navigation, cart badge and flash messages. |
| views/partials/footer.ejs | Contains the shared website footer. |

### Original Assignment 2 Files

| File | Changes |
|------|---------|
| index.html | Converted into views/index.ejs. |
| product.html | Converted into views/product.ejs. |
| style.css | Moved to public/style.css. |
| images/product1.webp | Moved to public/images/. |
| images/product2.webp | Moved to public/images/. |
| images/product3.jfif | Moved to public/images/. |
| images/product4.jfif | Moved to public/images/. |
| images/product5.jfif | Moved to public/images/. |
| images/product6.webp | Moved to public/images/. |
| images/product7.jfif | Moved to public/images/. |
| images/product8.jfif | Moved to public/images/. |

## Database Information

- Database Name: zariya_final
- Collection Name: products
- Total Seeded Products: 9
- Maximum Cart Quantity Per Product: 4
- Shipping Charges: Rs. 200
- Free Shipping Threshold: Rs. 4600

## Session Management

The shopping cart is stored in a server-side session.
Each cart item contains a product ID and quantity.

The session cookie has the following settings:

- HttpOnly: true
- SameSite: Lax
- Expiry: 1 hour

The application uses the default in-memory session store.
Restarting the server clears existing sessions.

## AI Tools Used

- ChatGPT by OpenAI

ChatGPT was used to help with code implementation,
EJS conversion, MongoDB integration, session management,
middleware, debugging, testing instructions and documentation.
The original website design was taken from my Assignment 2
project.
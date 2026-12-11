// Store product data
let products = [];

// Select the product grid
const productGrid = document.getElementById("product-grid");

// Load products from JSON file
async function loadProducts() {
    try {
        const response = await fetch("products.json");

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        products = await response.json();

        displayProducts();

    } catch (error) {
        console.error("Error loading products:", error);
        productGrid.innerHTML = "<p>Unable to load products.</p>";
    }
}

// Display products dynamically
function displayProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="col-12 col-md-6 col-lg-3">
            <div class="card h-100">

                <a href="product.html?id=${product.id}">
                    <img src="${product.image}"
                         class="card-img-top"
                         alt="${product.name}">
                </a>

                <div class="card-body text-center">

                    <h5 class="card-title">${product.name}</h5>

                    <p class="card-text">
                        Rs. ${product.price.toLocaleString()}
                    </p>

                    <button class="btn btn-dark"
                            data-id="${product.id}">
                        Add to Cart
                    </button>

                </div>
            </div>
        </div>
    `).join("");
}

// Load products when the page opens
if (productGrid) {
    loadProducts();
}
// Load saved cart or create an empty cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Update cart count in header
function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// Add product to cart
function addToCart(productId) {

    const product = products.find(p => p.id === productId);

    if (!product) {
        return;
    }

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
}

// Handle Add to Cart button clicks
if (productGrid) {
    productGrid.addEventListener("click", function(event) {

        const button = event.target.closest("button[data-id]");

        if (button) {
            const productId = Number(button.dataset.id);
            addToCart(productId);
        }
    });
}

// Display saved cart count on page load
updateCartCount();
// Select cart page elements
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Display cart products
function renderCart() {

    if (!cartItems) {
        return;
    }

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <tr>
                <td colspan="5">
                    Your cart is empty.
                </td>
            </tr>
        `;

    } else {

        cartItems.innerHTML = cart.map(item => `
            <tr>
                <td>
                    <img src="${item.image}"
                         alt="${item.name}"
                         width="80">

                    <p>${item.name}</p>
                </td>

                <td>Rs. ${item.price.toLocaleString()}</td>

                <td>
                    <button class="btn btn-outline-dark btn-sm"
                            onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span class="mx-2">${item.quantity}</span>

                    <button class="btn btn-outline-dark btn-sm"
                            onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>
                </td>

                <td>
                    Rs. ${(item.price * item.quantity).toLocaleString()}
                </td>

                <td>
                    <button class="btn btn-danger btn-sm"
                            onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </td>
            </tr>
        `).join("");
    }

    // Calculate grand total
    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    cartTotal.textContent = total.toLocaleString();

    // Prevent checkout if cart is empty
    const checkoutBtn = document.getElementById("checkout-btn");

    checkoutBtn.classList.toggle("disabled", cart.length === 0);
}

// Increase or decrease quantity
function changeQuantity(productId, change) {

    const item = cart.find(p => p.id === productId);

    if (item) {

        item.quantity += change;

        if (item.quantity <= 0) {
            removeItem(productId);
            return;
        }

        saveCart();
        renderCart();
    }
}

// Remove product from cart
function removeItem(productId) {

    cart = cart.filter(item => item.id !== productId);

    saveCart();
    renderCart();
}

// Display cart when page opens
if (cartItems) {
    renderCart();
}
// Checkout form validation
const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    const checkoutTotal = document.getElementById("checkout-total");

    // Display order total
    checkoutTotal.textContent = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0).toLocaleString();

    checkoutForm.addEventListener("submit", function(event) {

        // Prevent automatic form submission
        event.preventDefault();

        // Get input values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const address = document.getElementById("address").value.trim();

        // Regular expressions
        const nameRegex = /^[A-Za-z ]{3,}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(03[0-9]{9}|\+923[0-9]{9})$/;

        let isValid = true;

        // Clear previous errors
        document.getElementById("name-error").textContent = "";
        document.getElementById("email-error").textContent = "";
        document.getElementById("phone-error").textContent = "";
        document.getElementById("address-error").textContent = "";

        const orderMessage = document.getElementById("order-message");
        orderMessage.textContent = "";

        // Validate name
        if (!nameRegex.test(name)) {
            document.getElementById("name-error").textContent =
                "Enter a valid name with at least 3 letters.";

            isValid = false;
        }

        // Validate email
        if (!emailRegex.test(email)) {
            document.getElementById("email-error").textContent =
                "Please enter a valid email address.";

            isValid = false;
        }

        // Validate phone
        if (!phoneRegex.test(phone)) {
            document.getElementById("phone-error").textContent =
                "Enter a valid Pakistani mobile number.";

            isValid = false;
        }

        // Validate address
        if (address.length < 10) {
            document.getElementById("address-error").textContent =
                "Please enter your complete delivery address.";

            isValid = false;
        }

        // Stop if validation fails
        if (!isValid) {
            return;
        }

        // Check if cart is empty
        if (cart.length === 0) {
            orderMessage.className = "text-danger mt-3 text-center";
            orderMessage.textContent = "Your cart is empty.";
            return;
        }

        // Successful demo checkout
        orderMessage.className = "text-success mt-3 text-center";
        orderMessage.textContent = "Order placed successfully! Thank you for shopping with ZARIYA.";

        // Clear cart
        cart = [];
        saveCart();

        // Reset total and form
        checkoutTotal.textContent = "0";
        checkoutForm.reset();
    });
}
// Dynamic product detail page
const productDetails = document.getElementById("product-details");

async function loadProductDetails() {

    try {

        const response = await fetch("products.json");

        if (!response.ok) {
            throw new Error("Unable to load product");
        }

        products = await response.json();

        // Get product ID from URL
        const params = new URLSearchParams(window.location.search);

        const productId = Number(params.get("id") || 1);

        // Find selected product
        const product = products.find(p => p.id === productId);

        if (!product) {
            productDetails.innerHTML = "<p>Product not found.</p>";
            return;
        }

        document.title = product.name + " | Zariya";

        // Display product details
        productDetails.innerHTML = `

            <div class="col-12 col-md-6">

                <img src="${product.image}"
                     class="img-fluid w-100 product-detail-img"
                     alt="${product.name}">

            </div>

            <div class="col-12 col-md-6">

                <h1 class="product-name">${product.name}</h1>

                <h3 class="product-price">
                    Rs. ${product.price.toLocaleString()}
                </h3>

                <p class="product-description">
                    Discover style and elegance with our
                    ${product.name}. Explore the Zariya collection
                    and find your perfect outfit.
                </p>

                <p><strong>Category:</strong> Women's Clothing</p>

                <div class="my-4">

                    <label for="quantity" class="form-label">
                        <strong>Quantity:</strong>
                    </label>

                    <input type="number"
                           id="quantity"
                           class="form-control quantity-input"
                           value="1"
                           min="1"
                           step="1"
                           max="100">

                </div>

                <button type="button"
                        class="btn btn-dark btn-lg"
                        id="detail-add-btn">
                    Add to Cart
                </button>

                <p id="product-message" class="mt-3"></p>

                <div class="mt-4">
                    <a href="index.html" class="back-link">
                        ← Continue Shopping
                    </a>
                </div>

            </div>
        `;

        // Handle Add to Cart button
        document.getElementById("detail-add-btn")
            .addEventListener("click", function() {

                const quantity = Number(
                    document.getElementById("quantity").value
                );

                const message = document.getElementById("product-message");

                if (!Number.isInteger(quantity) ||
                    quantity < 1 || quantity > 100) {

                    message.className = "text-danger mt-3";
                    message.textContent = "Enter a quantity between 1 and 100.";
                    return;
                }

                for (let i = 0; i < quantity; i++) {
                    addToCart(productId);
                }

                message.className = "text-success mt-3";
                message.textContent = "Product added to cart successfully!";
            });

    } catch (error) {

        console.error("Error:", error);

        productDetails.innerHTML = "<p>Unable to load product details.</p>";
    }
}

// Load product details when page opens
if (productDetails) {
    loadProductDetails();
}


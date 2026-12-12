// ==================== PRODUCTS ====================

let products = [];

const productGrid = document.getElementById("product-grid");

async function loadProducts() {

    try {

        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        products = await response.json();

        displayProducts();

    } catch (error) {

        console.error(error);
        productGrid.innerHTML = "<p>Unable to load products.</p>";
    }
}

function displayProducts() {

    productGrid.innerHTML = products.map(product => `

        <div class="col-12 col-sm-6 col-md-4 col-lg-3">

            <div class="card product-card h-100">

                <a href="product.html?id=${product.id}">
                    <img src="${product.image}"
                         class="card-img-top product-img"
                         alt="${product.name}">
                </a>

                <div class="card-body text-center">

                    <h5 class="card-title">${product.name}</h5>

                    <p class="card-text">
                        Rs. ${product.price.toLocaleString()}
                    </p>

                    <a href="product.html?id=${product.id}"
                       class="btn btn-outline-dark mb-2">
                        View Details
                    </a>

                    <button class="btn btn-dark add-to-cart"
                            data-id="${product.id}">
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>

    `).join("");
}

if (productGrid) {

    loadProducts();

    productGrid.addEventListener("click", function(event) {

        const button = event.target.closest(".add-to-cart");

        if (button) {

            addToCart(Number(button.dataset.id));

            alert("Product added to cart!");
        }
    });
}


// ==================== CART ====================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
}

function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {

        cartCount.textContent = cart.reduce((sum, item) => {
            return sum + item.quantity;
        }, 0);
    }
}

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

function renderCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) {
        return;
    }

    const checkoutButton =
        document.getElementById("checkout-btn") ||
        document.querySelector('a[href="checkout.html"]');

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    Your cart is empty.
                </td>
            </tr>
        `;

        cartTotal.textContent = "0";

        if (checkoutButton) {
            checkoutButton.classList.add("disabled");
            checkoutButton.disabled = true;
        }

        return;
    }

    if (checkoutButton) {
        checkoutButton.classList.remove("disabled");
        checkoutButton.disabled = false;
    }

    cartItems.innerHTML = cart.map(item => `

        <tr>

            <td>
                <img src="${item.image}"
                     alt="${item.name}"
                     width="80">
            </td>

            <td>${item.name}</td>

            <td>Rs. ${item.price.toLocaleString()}</td>

            <td>

                <button class="btn btn-sm btn-outline-dark"
                        onclick="changeQuantity(${item.id}, -1)">
                    -
                </button>

                <span class="mx-2">${item.quantity}</span>

                <button class="btn btn-sm btn-outline-dark"
                        onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

            </td>

            <td>
                Rs. ${(item.price * item.quantity).toLocaleString()}
            </td>

            <td>
                <button class="btn btn-sm btn-danger"
                        onclick="removeItem(${item.id})">
                    Remove
                </button>
            </td>

        </tr>

    `).join("");

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    cartTotal.textContent = total.toLocaleString();
}

function changeQuantity(productId, change) {

    const item = cart.find(item => item.id === productId);

    if (item) {

        item.quantity += change;

        if (item.quantity <= 0) {

            cart = cart.filter(item => item.id !== productId);
        }

        saveCart();

        renderCart();
    }
}

function removeItem(productId) {

    cart = cart.filter(item => item.id !== productId);

    saveCart();

    renderCart();
}

updateCartCount();

renderCart();


// ==================== PRODUCT DETAILS ====================

const productDetails = document.getElementById("product-details");

async function loadProductDetails() {

    try {

        const params = new URLSearchParams(window.location.search);

        const productId = Number(params.get("id") || 1);

        const response = await fetch(`/api/products/${productId}`);

        if (response.status === 404) {

            productDetails.innerHTML = "<p>Product not found.</p>";

            return;
        }

        if (!response.ok) {
            throw new Error("Unable to load product");
        }

        const product = await response.json();

        products = [product];

        document.title = product.name + " | Zariya";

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

        document.getElementById("detail-add-btn")
            .addEventListener("click", function() {

                const quantity = Number(
                    document.getElementById("quantity").value
                );

                const message =
                    document.getElementById("product-message");

                if (!Number.isInteger(quantity) ||
                    quantity < 1 || quantity > 100) {

                    message.className = "text-danger mt-3";

                    message.textContent =
                        "Enter a quantity between 1 and 100.";

                    return;
                }

                for (let i = 0; i < quantity; i++) {

                    addToCart(productId);
                }

                message.className = "text-success mt-3";

                message.textContent =
                    "Product added to cart successfully!";
            });

    } catch (error) {

        console.error(error);

        productDetails.innerHTML =
            "<p>Unable to load product details.</p>";
    }
}

if (productDetails) {

    loadProductDetails();
}


// ==================== LOGIN / REGISTER / LOGOUT ====================

const authLinks = document.getElementById("auth-links");

if (authLinks) {

    const token = localStorage.getItem("token");

    if (token) {

        authLinks.innerHTML = `

            <a href="#" id="logout-btn"
               class="text-dark text-decoration-none mx-2">
                Logout
            </a>

        `;

        document.getElementById("logout-btn")
            .addEventListener("click", function(event) {

                event.preventDefault();

                localStorage.removeItem("token");

                window.location.href = "index.html";
            });

    } else {

        authLinks.innerHTML = `

            <a href="login.html"
               class="text-dark text-decoration-none mx-2">
                Login
            </a>

            <a href="register.html"
               class="text-dark text-decoration-none mx-2">
                Register
            </a>

        `;
    }
}


// ==================== CHECKOUT ====================

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    const token = localStorage.getItem("token");

    if (!token) {

        alert("Please login before placing an order.");

        window.location.href = "login.html";
    }

    const checkoutTotal = document.getElementById("checkout-total");

    checkoutTotal.textContent = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0).toLocaleString();

    checkoutForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!token) {
            return;
        }

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const address = document.getElementById("address").value.trim();

        const nameRegex = /^[A-Za-z ]{3,}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(03[0-9]{9}|\+923[0-9]{9})$/;

        let isValid = true;

        document.getElementById("name-error").textContent = "";
        document.getElementById("email-error").textContent = "";
        document.getElementById("phone-error").textContent = "";
        document.getElementById("address-error").textContent = "";

        const orderMessage = document.getElementById("order-message");

        orderMessage.textContent = "";

        if (!nameRegex.test(name)) {

            document.getElementById("name-error").textContent =
                "Enter a valid name with at least 3 letters.";

            isValid = false;
        }

        if (!emailRegex.test(email)) {

            document.getElementById("email-error").textContent =
                "Please enter a valid email address.";

            isValid = false;
        }

        if (!phoneRegex.test(phone)) {

            document.getElementById("phone-error").textContent =
                "Enter a valid Pakistani mobile number.";

            isValid = false;
        }

        if (address.length < 10) {

            document.getElementById("address-error").textContent =
                "Please enter your complete delivery address.";

            isValid = false;
        }

        if (!isValid) {
            return;
        }

        if (cart.length === 0) {

            orderMessage.className = "text-danger mt-3 text-center";

            orderMessage.textContent = "Your cart is empty.";

            return;
        }

        const submitButton =
            checkoutForm.querySelector('[type="submit"]');

        if (submitButton) {

            submitButton.disabled = true;
        }

        try {

            const response = await fetch("/api/orders", {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    "Authorization": `Bearer ${token}`
                },

                body: JSON.stringify({

                    cart,
                    name,
                    email,
                    phone,
                    address
                })
            });

            const data = await response.json();

            if (response.status === 401) {

                localStorage.removeItem("token");

                alert("Please login again.");

                window.location.href = "login.html";

                return;
            }

            if (!response.ok) {

                orderMessage.className = "text-danger mt-3 text-center";

                orderMessage.textContent =
                    data.message || "Unable to place order.";

                return;
            }

            orderMessage.className = "text-success mt-3 text-center";

            orderMessage.textContent =
                "Order placed successfully! Thank you for shopping with ZARIYA.";

            cart = [];

            saveCart();

            checkoutTotal.textContent = "0";

            checkoutForm.reset();

        } catch (error) {

            orderMessage.className = "text-danger mt-3 text-center";

            orderMessage.textContent =
                "Unable to connect to server.";

        } finally {

            if (submitButton) {

                submitButton.disabled = false;
            }
        }
    });
}
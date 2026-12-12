const registerForm = document.getElementById("register-form");
const loginForm = document.getElementById("login-form");
const message = document.getElementById("auth-message");

// Registration
if (registerForm) {

    registerForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {

            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (response.ok) {

                alert("Registration successful!");
                window.location.href = "login.html";

            } else {

                message.className = "text-danger mt-3";
                message.textContent = data.message;
            }

        } catch (error) {

            message.className = "text-danger mt-3";
            message.textContent = "Unable to connect to server.";
        }
    });
}

// Login
if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {

            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {

                localStorage.setItem("token", data.token);

                alert("Login successful!");
                window.location.href = "index.html";

            } else {

                message.className = "text-danger mt-3";
                message.textContent = data.message;
            }

        } catch (error) {

            message.className = "text-danger mt-3";
            message.textContent = "Unable to connect to server.";
        }
    });
}

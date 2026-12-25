
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginMessage = document.getElementById("loginMessage");
const forgotPassword = document.getElementById("forgotPassword");

// Show or hide password
togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }
});

// Login form validation
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        loginMessage.textContent = "Please complete all fields.";
        loginMessage.style.color = "#e53935";
        return;
    }

    if (password.length < 8) {
        loginMessage.textContent =
            "Your password must contain at least 8 characters.";
        loginMessage.style.color = "#e53935";
        return;
    }

    loginMessage.textContent =
        "Your details passed validation. Secure login will be activated when authentication is connected.";
    loginMessage.style.color = "#16834a";
});

// Forgot password
forgotPassword.addEventListener("click", function (event) {
    event.preventDefault();

    loginMessage.textContent =
        "Password recovery will be available when secure authentication is connected.";
    loginMessage.style.color = "#7654E8";
});

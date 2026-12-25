
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginMessage = document.getElementById("loginMessage");
const forgotPassword = document.getElementById("forgotPassword");

const supabase = window.supabaseClient;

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

// Login
loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        loginMessage.textContent = "Please complete all fields.";
        loginMessage.style.color = "#e53935";
        return;
    }

    const submitButton = loginForm.querySelector('button[type="submit"]');

    if (submitButton) {
        submitButton.disabled = true;
    }

    loginMessage.style.color = "#7654E8";
    loginMessage.textContent = "Signing you in...";

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            throw error;
        }

        loginMessage.style.color = "#16834a";
        loginMessage.textContent =
            "Welcome back! You have successfully signed in to TrustLink.";

    } catch (error) {
        console.error("TrustLink login error:", error);

        loginMessage.style.color = "#e53935";
        loginMessage.textContent =
            error.message || "Login failed. Please check your details.";

    } finally {
        if (submitButton) {
            submitButton.disabled = false;
        }
    }
});

// Password recovery
forgotPassword.addEventListener("click", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    if (!email) {
        loginMessage.style.color = "#e53935";
        loginMessage.textContent =
            "Please enter your email address first.";
        return;
    }

    loginMessage.style.color = "#7654E8";
    loginMessage.textContent = "Sending password recovery email...";

    try {
        const { error } = await supabase.auth.resetPasswordForEmail(email);

        if (error) {
            throw error;
        }

        loginMessage.style.color = "#16834a";
        loginMessage.textContent =
            "If an account exists for this email, a password recovery link will be sent.";

    } catch (error) {
        console.error("Password recovery error:", error);

        loginMessage.style.color = "#e53935";
        loginMessage.textContent =
            error.message || "Unable to send recovery email. Please try again.";
    }
});


const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginMessage = document.getElementById("loginMessage");
const forgotPassword = document.getElementById("forgotPassword");
const loginIdentifier = document.getElementById("loginIdentifier");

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

    const identifier = loginIdentifier.value.trim();
    const password = passwordInput.value;

    if (!supabase) {
        loginMessage.textContent =
            "Connection error. Please refresh and try again.";
        loginMessage.style.color = "#e53935";
        return;
    }

    if (!identifier || !password) {
        loginMessage.textContent = "Please complete all fields.";
        loginMessage.style.color = "#e53935";
        return;
    }

    const submitButton = loginForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    loginMessage.style.color = "#7654E8";
    loginMessage.textContent = "Signing you in...";

    try {
        let result;

        if (identifier.includes("@")) {
            // Email login
            result = await supabase.auth.signInWithPassword({
                email: identifier,
                password: password
            });

        } else if (/^\+?[0-9\s()-]{7,20}$/.test(identifier)) {
            // Phone login
            result = await supabase.auth.signInWithPassword({
                phone: identifier.replace(/[\s()-]/g, ""),
                password: password
            });

        } else {
            throw new Error(
                "Username login is not active yet. Please use your email address or registered phone number for now."
            );
        }

        if (result.error) {
            throw result.error;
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
        submitButton.disabled = false;
    }
});

// Password recovery
forgotPassword.addEventListener("click", async function (event) {
    event.preventDefault();

    const identifier = loginIdentifier.value.trim();

    if (!identifier || !identifier.includes("@")) {
        loginMessage.style.color = "#e53935";
        loginMessage.textContent =
            "Please enter your email address to reset your password.";
        return;
    }

    loginMessage.style.color = "#7654E8";
    loginMessage.textContent = "Sending password recovery email...";

    try {
        const { error } = await supabase.auth.resetPasswordForEmail(
            identifier
        );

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

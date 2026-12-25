
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const loginMessage = document.getElementById("loginMessage");
    const forgotPassword = document.getElementById("forgotPassword");
    const loginIdentifier = document.getElementById("loginIdentifier");

    const supabaseClient = window.supabaseClient;

    // Check that the login page elements exist
    if (
        !loginForm ||
        !passwordInput ||
        !togglePassword ||
        !loginMessage ||
        !forgotPassword ||
        !loginIdentifier
    ) {
        console.error("TrustLink login: Required page elements are missing.");
        return;
    }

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

    // Display login messages
    function showMessage(message, color) {
        loginMessage.textContent = message;
        loginMessage.style.color = color;
    }

    // Login
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!supabaseClient) {
            showMessage(
                "Connection error. Please refresh and try again.",
                "#e53935"
            );
            return;
        }

        const identifier = loginIdentifier.value.trim();
        const password = passwordInput.value;

        if (!identifier || !password) {
            showMessage("Please complete all fields.", "#e53935");
            return;
        }

        const submitButton = loginForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        showMessage("Signing you in...", "#7654E8");

        try {
            let session = null;

            // Email login
            if (identifier.includes("@")) {
                const { data, error } =
                    await supabaseClient.auth.signInWithPassword({
                        email: identifier,
                        password: password
                    });

                if (error) throw error;

                session = data.session;
            }

            // International phone login
            else if (identifier.startsWith("+")) {
                const { data, error } =
                    await supabaseClient.auth.signInWithPassword({
                        phone: identifier.replace(/[^\d+]/g, ""),
                        password: password
                    });

                if (error) throw error;

                session = data.session;
            }

            // Username login
            else {
                const { data, error } =
                    await supabaseClient.functions.invoke(
                        "username-login",
                        {
                            body: {
                                username: identifier,
                                password: password
                            }
                        }
                    );

                if (error) throw error;

                if (!data || !data.session) {
                    throw new Error(
                        data?.error || "Invalid username or password."
                    );
                }

                const { data: sessionData, error: sessionError } =
                    await supabaseClient.auth.setSession({
                        access_token: data.session.access_token,
                        refresh_token: data.session.refresh_token
                    });

                if (sessionError) throw sessionError;

                session = sessionData.session;
            }

            if (!session) {
                throw new Error(
                    "Login could not be completed. Please try again."
                );
            }

            showMessage(
                "Welcome back! Redirecting you to TrustLink...",
                "#16834a"
            );

            // Redirect after successful login
            window.setTimeout(function () {
                window.location.href = "index.html";
            }, 1200);

        } catch (error) {
            console.error("TrustLink login error:", error);

            let message = error.message ||
                "Login failed. Please check your details.";

            if (
                message.toLowerCase().includes("email not confirmed")
            ) {
                message = "Please confirm your email address before logging in.";
            }

            showMessage(message, "#e53935");

        } finally {
            submitButton.disabled = false;
        }
    });

    // Forgot password (email only)
    forgotPassword.addEventListener("click", async function (event) {
        event.preventDefault();

        if (!supabaseClient) {
            showMessage("Connection error. Please refresh.", "#e53935");
            return;
        }

        const identifier = loginIdentifier.value.trim();

        if (!identifier.includes("@")) {
            showMessage(
                "Please enter your registered email address to reset your password.",
                "#e53935"
            );
            return;
        }

        showMessage("Sending password recovery email...", "#7654E8");

        try {
            const { error } =
                await supabaseClient.auth.resetPasswordForEmail(identifier);

            if (error) throw error;

            showMessage(
                "If an account exists for this email, a recovery link will be sent.",
                "#16834a"
            );

        } catch (error) {
            console.error("TrustLink password recovery error:", error);

            showMessage(
                error.message || "Unable to send recovery email.",
                "#e53935"
            );
        }
    });
});


const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginMessage = document.getElementById("loginMessage");
const forgotPassword = document.getElementById("forgotPassword");
const loginIdentifier = document.getElementById("loginIdentifier");

const supabaseClient = window.supabaseClient;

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
        loginMessage.textContent = "Connection error. Please refresh and try again.";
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
        let session;

        if (identifier.includes("@")) {
            // Email login
            const { data, error } = await supabase.auth.signInWithPassword({
                email: identifier,
                password
            });

            if (error) throw error;
            session = data.session;

        } else if (identifier.startsWith("+")) {
            // International-format phone login
            const { data, error } = await supabase.auth.signInWithPassword({
                phone: identifier.replace(/[^\d+]/g, ""),
                password
            });

            if (error) throw error;
            session = data.session;

        } else {
            // Username login through the Edge Function
            const { data, error } = await supabase.functions.invoke(
                "username-login",
                {
                    body: {
                        username: identifier,
                        password
                    }
                }
            );

            if (error) throw error;

            if (!data || !data.session) {
                throw new Error(
                    data?.error || "Unable to sign in. Please try again."
                );
            }

            // Save the returned session in the browser
            const { data: sessionData, error: sessionError } =
                await supabase.auth.setSession({
                    access_token: data.session.access_token,
                    refresh_token: data.session.refresh_token
                });

            if (sessionError) throw sessionError;
            session = sessionData.session;
        }

        if (!session) {
            throw new Error("Login could not be completed. Please try again.");
        }

        loginMessage.style.color = "#16834a";
        loginMessage.textContent =
            "Welcome back! You have successfully signed in to TrustLink.";

        // Redirect to homepage after successful login
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1200);

    } catch (error) {
        console.error("TrustLink login error:", error);

        loginMessage.style.color = "#e53935";
        loginMessage.textContent =
            error.message || "Login failed. Please check your details.";

    } finally {
        submitButton.disabled = false;
    }
});

// Password recovery (email only)
forgotPassword.addEventListener("click", async function (event) {
    event.preventDefault();

    const identifier = loginIdentifier.value.trim();

    if (!identifier.includes("@")) {
        loginMessage.style.color = "#e53935";
        loginMessage.textContent =
            "Please enter your email address to reset your password.";
        return;
    }

    loginMessage.style.color = "#7654E8";
    loginMessage.textContent = "Sending password recovery email...";

    try {
        const { error } = await supabase.auth.resetPasswordForEmail(identifier);

        if (error) throw error;

        loginMessage.style.color = "#16834a";
        loginMessage.textContent =
            "If an account exists for this email, a recovery link will be sent.";

    } catch (error) {
        console.error("Password recovery error:", error);

        loginMessage.style.color = "#e53935";
        loginMessage.textContent =
            error.message || "Unable to send recovery email. Please try again.";
    }
});

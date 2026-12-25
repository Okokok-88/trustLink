
const signupForm = document.getElementById("signupForm");
const formMessage = document.getElementById("formMessage");

signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const supabase = window.supabaseClient;

    if (!supabase) {
        formMessage.textContent =
            "Connection error. Please refresh and try again.";
        formMessage.style.color = "#d93025";
        return;
    }

    const fullname = document.getElementById("fullname").value.trim();
    const username = document.getElementById("username").value.trim().toLowerCase();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;

    const selectedRoles = Array.from(
        document.querySelectorAll('input[name="roles"]:checked')
    ).map(role => role.value);

    formMessage.style.color = "#d93025";

    if (!fullname || !username || !email || !phone || !password || !confirmPassword) {
        formMessage.textContent = "Please complete all required fields.";
        return;
    }

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
        formMessage.textContent =
            "Username must be 3–20 characters and contain only letters, numbers or underscores.";
        return;
    }

    if (selectedRoles.length === 0) {
        formMessage.textContent =
            "Please select at least one account type.";
        return;
    }

    if (password.length < 8) {
        formMessage.textContent =
            "Your password must be at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        formMessage.textContent = "Your passwords do not match.";
        return;
    }

    if (!terms) {
        formMessage.textContent =
            "Please agree to the Terms and Conditions.";
        return;
    }

    const submitButton = signupForm.querySelector('button[type="submit"]');

    if (submitButton) {
        submitButton.disabled = true;
    }

    formMessage.style.color = "#7654E8";
    formMessage.textContent = "Creating your TrustLink account...";

    try {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    full_name: fullname,
                    username: username,
                    phone: phone,
                    roles: selectedRoles
                }
            }
        });

        if (error) {
            throw error;
        }

        formMessage.style.color = "#238636";

        if (data.session) {
            formMessage.textContent =
                "Your TrustLink account has been created successfully!";
        } else {
            formMessage.textContent =
                "Registration successful! Please check your email and confirm your account before logging in.";
        }

        signupForm.reset();

    } catch (error) {
        console.error("TrustLink signup error:", error);

        const errorText = (error.message || "").toLowerCase();

        if (
            errorText.includes("profiles_username_unique") ||
            errorText.includes("duplicate key")
        ) {
            formMessage.textContent =
                "That username is already taken. Please choose another.";
        } else if (errorText.includes("database error")) {
            formMessage.textContent =
                "We couldn't save your profile. Please try another username or contact support if the problem continues.";
        } else {
            formMessage.textContent =
                error.message || "Registration failed. Please try again.";
        }

        formMessage.style.color = "#d93025";

    } finally {
        if (submitButton) {
            submitButton.disabled = false;
        }
    }
});

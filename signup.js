
const signupForm = document.getElementById("signupForm");
const formMessage = document.getElementById("formMessage");

signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const supabase = window.supabaseClient;

    if (!supabase) {
        formMessage.textContent = "Connection error. Please refresh and try again.";
        formMessage.style.color = "#d93025";
        return;
    }

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;

    const selectedRoles = Array.from(
        document.querySelectorAll('input[name="roles"]:checked')
    ).map(role => role.value);

    formMessage.style.color = "#d93025";

    if (!fullname || !email || !phone || !password || !confirmPassword) {
        formMessage.textContent = "Please complete all required fields.";
        return;
    }

    if (selectedRoles.length === 0) {
        formMessage.textContent = "Please select at least one account type.";
        return;
    }

    if (password.length < 8) {
        formMessage.textContent = "Your password must be at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        formMessage.textContent = "Your passwords do not match.";
        return;
    }

    if (!terms) {
        formMessage.textContent = "Please agree to the Terms and Conditions.";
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
                "Your TrustLink account has been created successfully. You can now log in.";
        } else {
            formMessage.textContent =
                "Your registration was successful! Please check your email for a confirmation link before logging in.";
        }

        signupForm.reset();

    } catch (error) {
        console.error("TrustLink signup error:", error);

        formMessage.style.color = "#d93025";
        formMessage.textContent =
            error.message || "Registration failed. Please try again.";

    } finally {
        if (submitButton) {
            submitButton.disabled = false;
        }
    }
});

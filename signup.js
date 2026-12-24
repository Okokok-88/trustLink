const signupForm = document.getElementById("signupForm");
const formMessage = document.getElementById("formMessage");
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;
    // Collect every selected role
    const selectedRoles = Array.from(
        document.querySelectorAll('input[name="roles"]:checked')
    ).map(role => role.value);
    formMessage.style.color = "#d93025";
    if (!fullname || !email || !phone || !password || !confirmPassword) {
        formMessage.textContent = "Please complete all required fields.";
        return;
    }
    if (selectedRoles.length === 0) {
        formMessage.textContent = "Please select at least one option.";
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
    formMessage.style.color = "#238636";
    formMessage.textContent =
        "Your details have been validated. Account registration will be available when TrustLink's secure backend is connected.";
    console.log("Selected roles:", selectedRoles);
});

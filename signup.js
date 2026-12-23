document.addEventListener(“DOMContentLoaded”, () => {

const signupForm = document.getElementById("signupForm");
if (!signupForm) return;
const message = document.getElementById("formMessage");
const submitButton = signupForm.querySelector(".create-account");
signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    message.textContent = "";
    message.style.color = "#D64545";
    // GET FORM VALUES
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const selectedRoles = document.querySelectorAll(
        'input[name="roles"]:checked'
    );
    const termsAccepted = document.getElementById("terms").checked;
    // CHECK REQUIRED FIELDS
    if (!fullname || !email || !phone || !password || !confirmPassword) {
        showMessage("Please complete all required fields.");
        return;
    }
    // CHECK ACCOUNT TYPE
    if (selectedRoles.length === 0) {
        showMessage("Please select at least one account type.");
        return;
    }
    // CHECK EMAIL
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showMessage("Please enter a valid email address.");
        return;
    }
    // CHECK PHONE
    if (!/^\+?[0-9\s()-]{7,20}$/.test(phone)) {
        showMessage("Please enter a valid phone number.");
        return;
    }
    // CHECK PASSWORD
    if (password.length < 8) {
        showMessage("Your password must contain at least 8 characters.");
        return;
    }
    if (password !== confirmPassword) {
        showMessage("Your passwords do not match.");
        return;
    }
    // CHECK TERMS
    if (!termsAccepted) {
        showMessage("Please accept the Terms and Privacy Policy.");
        return;
    }
    // TEMPORARY SUCCESS MESSAGE
    const roles = Array.from(selectedRoles).map(role => role.value);
    message.style.color = "#21966A";
    message.textContent =
        "Your information passed the initial checks. Account creation will be available when secure authentication is connected.";
    console.log("Selected account types:", roles);
    submitButton.disabled = true;
    submitButton.textContent = "Validation complete";
});
function showMessage(text) {
    message.textContent = text;
    message.style.color = "#D64545";
}

});

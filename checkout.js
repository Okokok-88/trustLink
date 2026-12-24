document.addEventListener(“DOMContentLoaded”, () => {
const checkoutForm = document.getElementById(“checkoutForm”);
const checkoutItems = document.getElementById(“checkoutItems”);
const checkoutSubtotal = document.getElementById(“checkoutSubtotal”);
const checkoutTotal = document.getElementById(“checkoutTotal”);
const checkoutMessage = document.getElementById(“checkoutMessage”);
const placeOrderButton = document.getElementById(“placeOrderButton”);

let cart = [];
try {
    cart = JSON.parse(localStorage.getItem("trustlinkCart")) || [];
} catch (error) {
    cart = [];
}
const validItems = cart.filter((item) =>
    item &&
    typeof item.name === "string" &&
    item.name.trim() !== "" &&
    Number.isFinite(Number(item.price)) &&
    Number.isInteger(Number(item.quantity)) &&
    Number(item.price) >= 0 &&
    Number(item.quantity) >= 1
);
const formatPrice = (amount) =>
    new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 2
    }).format(amount);
function displayCheckoutItems() {
    checkoutItems.innerHTML = "";
    if (validItems.length === 0) {
        checkoutItems.textContent =
            "Your cart is empty. Please add products before checkout.";
        checkoutSubtotal.textContent = formatPrice(0);
        checkoutTotal.textContent = formatPrice(0);
        placeOrderButton.disabled = true;
        return;
    }
    let subtotal = 0;
    validItems.forEach((item) => {
        const itemTotal = Number(item.price) * Number(item.quantity);
        subtotal += itemTotal;
        const product = document.createElement("div");
        product.className = "checkout-product";
        const details = document.createElement("div");
        details.className = "checkout-product-details";
        const name = document.createElement("h4");
        name.textContent = item.name;
        const quantity = document.createElement("p");
        quantity.textContent = `Quantity: ${item.quantity}`;
        const price = document.createElement("span");
        price.className = "checkout-product-price";
        price.textContent = formatPrice(itemTotal);
        details.append(name, quantity);
        product.append(details, price);
        checkoutItems.appendChild(product);
    });
    checkoutSubtotal.textContent = formatPrice(subtotal);
    checkoutTotal.textContent = formatPrice(subtotal);
}
checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    checkoutMessage.textContent = "";
    if (validItems.length === 0) {
        checkoutMessage.textContent =
            "Your cart is empty. Please add products first.";
        return;
    }
    if (!checkoutForm.checkValidity()) {
        checkoutForm.reportValidity();
        return;
    }
    const deliveryInformation = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        city: document.getElementById("city").value.trim(),
        state: document.getElementById("state").value,
        deliveryNote: document.getElementById("deliveryNote").value.trim()
    };
    try {
        sessionStorage.setItem(
            "trustlinkDeliveryInformation",
            JSON.stringify(deliveryInformation)
        );
        window.location.href = "order-review.html";
    } catch (error) {
        checkoutMessage.textContent =
            "We couldn't continue. Please try again.";
    }
});
displayCheckoutItems();

});

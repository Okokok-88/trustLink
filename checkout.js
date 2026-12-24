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
const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 2
    }).format(amount);
};
function displayCheckoutItems() {
    checkoutItems.innerHTML = "";
    const validItems = cart.filter((item) => {
        return (
            item &&
            typeof item.name === "string" &&
            Number.isFinite(Number(item.price)) &&
            Number.isFinite(Number(item.quantity)) &&
            Number(item.price) >= 0 &&
            Number(item.quantity) >= 1
        );
    });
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
        details.appendChild(name);
        details.appendChild(quantity);
        product.appendChild(details);
        product.appendChild(price);
        checkoutItems.appendChild(product);
    });
    checkoutSubtotal.textContent = formatPrice(subtotal);
    checkoutTotal.textContent = formatPrice(subtotal);
}
checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    checkoutMessage.textContent = "";
    if (cart.length === 0) {
        checkoutMessage.textContent =
            "Your cart is empty. Please add products first.";
        return;
    }
    if (!checkoutForm.checkValidity()) {
        checkoutForm.reportValidity();
        return;
    }
    window.location.href = "order-review.html";
});
displayCheckoutItems();

});

document.addEventListener(“DOMContentLoaded”, () => {
const checkoutForm = document.getElementById(“checkoutForm”);
const checkoutItems = document.getElementById(“checkoutItems”);
const checkoutSubtotal = document.getElementById(“checkoutSubtotal”);
const checkoutTotal = document.getElementById(“checkoutTotal”);
const checkoutMessage = document.getElementById(“checkoutMessage”);
const placeOrderButton = document.getElementById(“placeOrderButton”);

const cart = JSON.parse(localStorage.getItem("trustlinkCart")) || [];
const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 2
    }).format(amount);
};
function displayCheckoutItems() {
    checkoutItems.innerHTML = "";
    if (cart.length === 0) {
        checkoutItems.textContent = "Your cart is empty. Please add products before checkout.";
        checkoutSubtotal.textContent = formatPrice(0);
        checkoutTotal.textContent = formatPrice(0);
        placeOrderButton.disabled = true;
        return;
    }
    let subtotal = 0;
    cart.forEach((item) => {
        const price = Number(item.price);
        const quantity = Number(item.quantity);
        if (
            !item.name ||
            !Number.isFinite(price) ||
            !Number.isFinite(quantity) ||
            price < 0 ||
            quantity < 1
        ) {
            return;
        }
        const itemTotal = price * quantity;
        subtotal += itemTotal;
        const product = document.createElement("div");
        product.className = "checkout-product";
        const details = document.createElement("div");
        details.className = "checkout-product-details";
        const name = document.createElement("h4");
        name.textContent = item.name;
        const quantityText = document.createElement("p");
        quantityText.textContent = `Quantity: ${quantity}`;
        const priceText = document.createElement("span");
        priceText.className = "checkout-product-price";
        priceText.textContent = formatPrice(itemTotal);
        details.appendChild(name);
        details.appendChild(quantityText);
        product.appendChild(details);
        product.appendChild(priceText);
        checkoutItems.appendChild(product);
    });
    checkoutSubtotal.textContent = formatPrice(subtotal);
    checkoutTotal.textContent = formatPrice(subtotal);
}
checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    checkoutMessage.textContent = "";
    checkoutMessage.style.color = "";
    if (cart.length === 0) {
        checkoutMessage.textContent = "Your cart is empty. Please add products first.";
        checkoutMessage.style.color = "red";
        return;
    }
    if (!checkoutForm.checkValidity()) {
        checkoutForm.reportValidity();
        return;
    }
    checkoutMessage.textContent =
        "Your delivery information has passed the initial checks. Secure order review and payment will be available when TrustLink's backend is connected.";
    checkoutMessage.style.color = "green";
});
displayCheckoutItems();

});

document.addEventListener(“DOMContentLoaded”, () => {
const reviewItems = document.getElementById(“reviewItems”);
const reviewSubtotal = document.getElementById(“reviewSubtotal”);
const reviewTotal = document.getElementById(“reviewTotal”);
const paymentButton = document.getElementById(“continuePaymentButton”);
const reviewMessage = document.getElementById(“reviewMessage”);

const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 2
    }).format(amount);
};
let cart = [];
try {
    cart = JSON.parse(localStorage.getItem("trustlinkCart")) || [];
} catch (error) {
    cart = [];
}
function displayOrder() {
    reviewItems.innerHTML = "";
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
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "Your shopping cart is empty. Add products before reviewing your order.";
        reviewItems.appendChild(emptyMessage);
        reviewSubtotal.textContent = formatPrice(0);
        reviewTotal.textContent = formatPrice(0);
        paymentButton.disabled = true;
        return;
    }
    let subtotal = 0;
    validItems.forEach((item) => {
        const price = Number(item.price);
        const quantity = Number(item.quantity);
        const itemTotal = price * quantity;
        subtotal += itemTotal;
        const product = document.createElement("div");
        product.className = "review-product";
        const details = document.createElement("div");
        const name = document.createElement("h3");
        name.textContent = item.name;
        const quantityText = document.createElement("p");
        quantityText.textContent = `Quantity: ${quantity}`;
        const priceText = document.createElement("strong");
        priceText.textContent = formatPrice(itemTotal);
        details.appendChild(name);
        details.appendChild(quantityText);
        product.appendChild(details);
        product.appendChild(priceText);
        reviewItems.appendChild(product);
    });
    reviewSubtotal.textContent = formatPrice(subtotal);
    reviewTotal.textContent = formatPrice(subtotal);
    paymentButton.disabled = true;
}
paymentButton.addEventListener("click", () => {
    reviewMessage.textContent =
        "Secure payment is not yet available. It will be activated after the payment system is integrated.";
});
displayOrder();

});

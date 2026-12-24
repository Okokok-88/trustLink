document.addEventListener(“DOMContentLoaded”, () => {
const reviewItems = document.getElementById(“reviewItems”);
const reviewSubtotal = document.getElementById(“reviewSubtotal”);
const reviewTotal = document.getElementById(“reviewTotal”);
const paymentButton = document.getElementById(“continuePaymentButton”);
const reviewMessage = document.getElementById(“reviewMessage”);

const formatPrice = (amount) =>
    new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 2
    }).format(amount);
let cart = [];
let delivery = null;
try {
    cart = JSON.parse(localStorage.getItem("trustlinkCart")) || [];
    delivery = JSON.parse(
        sessionStorage.getItem("trustlinkDeliveryInformation")
    );
} catch (error) {
    cart = [];
}
function displayDeliveryInformation() {
    const fields = {
        reviewName: delivery?.fullName,
        reviewEmail: delivery?.email,
        reviewPhone: delivery?.phone,
        reviewAddress: delivery?.address,
        reviewCity: delivery?.city,
        reviewState: delivery?.state,
        reviewNote: delivery?.deliveryNote || "No special instructions"
    };
    Object.entries(fields).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value || "Not provided";
        }
    });
    if (!delivery) {
        reviewMessage.textContent =
            "Delivery information is missing. Please return to checkout.";
        paymentButton.disabled = true;
    }
}
function displayOrder() {
    reviewItems.innerHTML = "";
    const validItems = cart.filter((item) =>
        item &&
        typeof item.name === "string" &&
        Number.isFinite(Number(item.price)) &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.price) >= 0 &&
        Number(item.quantity) >= 1
    );
    if (validItems.length === 0) {
        reviewItems.textContent =
            "Your shopping cart is empty. Please add products before reviewing your order.";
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
        details.append(name, quantityText);
        product.append(details, priceText);
        reviewItems.appendChild(product);
    });
    reviewSubtotal.textContent = formatPrice(subtotal);
    reviewTotal.textContent = formatPrice(subtotal);
    paymentButton.disabled = true;
}
paymentButton.addEventListener("click", () => {
    reviewMessage.textContent =
        "Secure payment will become available after payment integration.";
});
displayDeliveryInformation();
displayOrder();

});

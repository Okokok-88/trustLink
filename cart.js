// TRUSTLINK SHOPPING CART

document.addEventListener(“DOMContentLoaded”, function () {

const cartItemsContainer = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");
const itemCount = document.getElementById("cartItemCount");
const subtotalElement = document.getElementById("cartSubtotal");
const totalElement = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
let cart = JSON.parse(localStorage.getItem("trustlinkCart")) || [];
// FORMAT NAIRA
function formatPrice(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        minimumFractionDigits: 2
    }).format(amount);
}
// SAVE CART
function saveCart() {
    localStorage.setItem("trustlinkCart", JSON.stringify(cart));
}
// DISPLAY CART
function renderCart() {
    cartItemsContainer.innerHTML = "";
    const validCart = cart.filter(item =>
        item &&
        typeof item.name === "string" &&
        Number.isFinite(Number(item.price)) &&
        Number.isFinite(Number(item.quantity)) &&
        Number(item.price) >= 0 &&
        Number(item.quantity) > 0
    );
    cart = validCart;
    const totalQuantity = cart.reduce(
        (total, item) => total + Number(item.quantity),
        0
    );
    const subtotal = cart.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0
    );
    itemCount.textContent =
        `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;
    subtotalElement.textContent = formatPrice(subtotal);
    totalElement.textContent = formatPrice(subtotal);
    emptyCart.style.display = cart.length === 0 ? "block" : "none";
    checkoutButton.disabled = cart.length === 0;
    cartItemsContainer.style.display =
        cart.length === 0 ? "none" : "block";
    cart.forEach(function (item, index) {
        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";
        const image = document.createElement("img");
        image.className = "cart-item-image";
        image.alt = item.name;
        image.src = item.image || "";
        const details = document.createElement("div");
        details.className = "cart-item-details";
        const name = document.createElement("h3");
        name.textContent = item.name;
        const price = document.createElement("p");
        price.className = "cart-item-price";
        price.textContent = formatPrice(Number(item.price));
        const controls = document.createElement("div");
        controls.className = "quantity-control";
        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", "Decrease quantity");
        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;
        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", "Increase quantity");
        decrease.addEventListener("click", function () {
            if (Number(item.quantity) > 1) {
                item.quantity = Number(item.quantity) - 1;
                saveCart();
                renderCart();
            }
        });
        increase.addEventListener("click", function () {
            item.quantity = Number(item.quantity) + 1;
            saveCart();
            renderCart();
        });
        controls.append(decrease, quantity, increase);
        details.append(name, price, controls);
        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.type = "button";
        remove.textContent = "Remove";
        remove.addEventListener("click", function () {
            cart.splice(index, 1);
            saveCart();
            renderCart();
        });
        cartItem.append(image, details, remove);
        cartItemsContainer.appendChild(cartItem);
    });
    saveCart();
}
// CHECKOUT PLACEHOLDER
checkoutButton.addEventListener("click", function () {
    if (cart.length > 0) {
        window.location.href = "checkout.html";
    }
});
renderCart();

});

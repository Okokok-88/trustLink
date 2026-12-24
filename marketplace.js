// TRUSTLINK MARKETPLACE

document.addEventListener(“DOMContentLoaded”, function () {

const searchInput = document.getElementById("productSearch");
const searchButton = document.getElementById("searchButton");
const categoryButtons = document.querySelectorAll(".category-item");
const productCards = document.querySelectorAll(".product-card");
const cartCount = document.querySelector(".cart-button span");
const addCartButtons = document.querySelectorAll(".add-cart");
let selectedCategory = "all";
let cart = JSON.parse(localStorage.getItem("trustlinkCart")) || [];
// UPDATE CART COUNT
function updateCartCount() {
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
    cartCount.textContent = totalItems;
    localStorage.setItem("trustlinkCart", JSON.stringify(cart));
}
// SEARCH PRODUCTS
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    productCards.forEach(function (card) {
        const productName = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.category;
        const matchesSearch = productName.includes(searchTerm);
        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;
        card.style.display =
            matchesSearch && matchesCategory ? "" : "none";
    });
}
searchButton.addEventListener("click", filterProducts);
searchInput.addEventListener("input", filterProducts);
// FILTER CATEGORIES
categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        categoryButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        selectedCategory = button.dataset.category;
        filterProducts();
    });
});
// ADD PRODUCTS TO CART
addCartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const card = button.closest(".product-card");
        const name = card.querySelector("h3").textContent.trim();
        const priceText = card.querySelector(".product-price").textContent;
        const price = Number(priceText.replace(/[^\d.]/g, ""));
        const image = card.querySelector(".product-image img").src;
        const existingProduct = cart.find(item => item.name === name);
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                name: name,
                price: price,
                image: image,
                quantity: 1
            });
        }
        updateCartCount();
        button.textContent = "Added ✓";
        setTimeout(() => {
            button.textContent = "Add to Cart";
        }, 1200);
    });
});
updateCartCount();

});

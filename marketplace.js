// TRUSTLINK MARKETPLACE

document.addEventListener(“DOMContentLoaded”, function () {

const searchInput = document.getElementById("productSearch");
const searchButton = document.getElementById("searchButton");
const categoryButtons = document.querySelectorAll(".category-item");
const productCards = document.querySelectorAll(".product-card");
const cartCount = document.querySelector(".cart-button span");
const addCartButtons = document.querySelectorAll(".add-cart");
let selectedCategory = "all";
// LOAD SAVED CART
let cart = JSON.parse(localStorage.getItem("trustlinkCart")) || [];
function updateCartCount() {
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
    cartCount.textContent = totalItems;
    localStorage.setItem("trustlinkCart", JSON.stringify(cart));
}
// SEARCH AND CATEGORY FILTER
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
            matchesSearch && matchesCategory ? "block" : "none";
    });
}
searchButton.addEventListener("click", filterProducts);
searchInput.addEventListener("input", filterProducts);
// CATEGORY SELECTION
categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        categoryButtons.forEach(function (item) {
            item.classList.remove("active");
        });
        button.classList.add("active");
        selectedCategory = button.dataset.category;
        filterProducts();
    });
});
// ADD PRODUCTS TO CART
addCartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const productCard = button.closest(".product-card");
        const productName =
            productCard.querySelector("h3").textContent;
        const productPrice =
            productCard.querySelector(".product-price").textContent;
        const existingProduct = cart.find(
            item => item.name === productName
        );
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });
        }
        updateCartCount();
        button.textContent = "Added ✓";
        setTimeout(function () {
            button.textContent = "Add to Cart";
        }, 1200);
    });
});
// INITIALISE CART
updateCartCount();

});

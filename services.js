
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("serviceSearch");
    const searchButton = document.getElementById("serviceSearchButton");
    const categoryButtons = document.querySelectorAll(".service-category");
    const serviceCards = document.querySelectorAll(".service-card");
    const serviceGrid = document.getElementById("serviceGrid");

    let activeCategory = "all";

    const noResults = document.createElement("p");
    noResults.className = "service-no-results";
    noResults.textContent = "No services match your search. Try another keyword or category.";
    noResults.style.display = "none";
    noResults.style.textAlign = "center";
    noResults.style.padding = "30px 10px";
    noResults.style.color = "#77717f";

    serviceGrid.after(noResults);

    function filterServices() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        serviceCards.forEach(card => {
            const category = card.dataset.category;
            const cardText = card.textContent.toLowerCase();

            const matchesCategory =
                activeCategory === "all" || category === activeCategory;

            const matchesSearch =
                searchTerm === "" || cardText.includes(searchTerm);

            const shouldShow = matchesCategory && matchesSearch;

            card.style.display = shouldShow ? "" : "none";

            if (shouldShow) {
                visibleCount++;
            }
        });

        noResults.style.display = visibleCount === 0 ? "block" : "none";
    }

    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            categoryButtons.forEach(item => item.classList.remove("active"));

            button.classList.add("active");
            activeCategory = button.dataset.category;

            filterServices();
        });
    });

    searchButton.addEventListener("click", filterServices);

    searchInput.addEventListener("input", filterServices);

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            filterServices();
        }
    });

    filterServices();
});

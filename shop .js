
document.addEventListener("DOMContentLoaded", function () {

    console.log("Techora Shop JS Loaded Successfully");

    // Elements
    const productCards = document.querySelectorAll(".shop-product-card");
    const categoryButtons = document.querySelectorAll(".category-filter");

    const productsCount = document.getElementById("productsCount");
    const maxPrice = document.getElementById("maxPrice");
    const maxPriceLabel = document.getElementById("maxPriceLabel");
    const emptyMessage = document.getElementById("emptyMessage");

    // Check elements
    console.log("Products:", productCards.length);
    console.log("Categories:", categoryButtons.length);

    if (!productCards.length || !categoryButtons.length || !maxPrice) {
        console.error("Shop elements are missing. Check HTML class names and IDs.");
        return;
    }

    let selectedCategory = "All";
    let selectedMaxPrice = Number(maxPrice.value);

    // FILTER FUNCTION
    function filterProducts() {

        let visibleCount = 0;

        productCards.forEach(function (card) {

            const category = card.dataset.category;
            const price = Number(card.dataset.price);

            const categoryMatch =
                selectedCategory === "All" ||
                category === selectedCategory;

            const priceMatch = price <= selectedMaxPrice;

            const showProduct = categoryMatch && priceMatch;

            card.hidden = !showProduct;

            if (showProduct) {
                visibleCount++;
            }

        });

        // Update products count
        if (productsCount) {
            productsCount.textContent =
                `Showing ${visibleCount} products`;
        }

        // Empty message
        if (emptyMessage) {
            emptyMessage.hidden = visibleCount !== 0;
        }

        console.log("Visible products:", visibleCount);
    }


    // CATEGORY FILTER
    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            filterProducts();

        });

    });


    // MAX PRICE FILTER
    maxPrice.addEventListener("input", function () {

        selectedMaxPrice = Number(this.value);

        if (maxPriceLabel) {
            maxPriceLabel.textContent = `$${selectedMaxPrice}`;
        }

        filterProducts();

    });


    // CATEGORY FROM URL
    const params = new URLSearchParams(window.location.search);
    const categoryFromURL = params.get("category");

    if (categoryFromURL) {

        const button = [...categoryButtons].find(function (btn) {
            return btn.dataset.category.toLowerCase() ===
                categoryFromURL.toLowerCase();
        });

        if (button) {
            button.click();
        }
    }


    // ADD TO CART
    document.querySelectorAll(".shop-add-cart").forEach(function (button) {

        button.addEventListener("click", function () {
            this.textContent = "Added ✓";
            this.classList.add("added");
        });

    });


    // PRODUCT MODAL
    const productModal = document.getElementById("productModal");
    const modalImage = document.getElementById("modalImage");
    const modalName = document.getElementById("modalName");
    const modalCategory = document.getElementById("modalCategory");
    const modalRating = document.getElementById("modalRating");
    const modalPrice = document.getElementById("modalPrice");

    const modalClose = document.getElementById("modalClose");
    const modalBackdrop = document.getElementById("modalBackdrop");

    document.querySelectorAll(".shop-view").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = this.closest(".shop-product-card");

            if (!card || !productModal) return;

            modalImage.src = card.dataset.image;
            modalName.textContent = card.dataset.name;
            modalCategory.textContent = card.dataset.category;
            modalRating.textContent =
                `⭐ ${card.dataset.rate} (${card.dataset.reviews} reviews)`;
            modalPrice.textContent = `$${card.dataset.price}`;

            productModal.classList.add("open");

        });

    });

    function closeModal() {
        if (productModal) {
            productModal.classList.remove("open");
        }
    }

    if (modalClose) {
        modalClose.addEventListener("click", closeModal);
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener("click", closeModal);
    }


    // INITIAL FILTER
    filterProducts();

});

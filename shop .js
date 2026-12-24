
document.addEventListener("DOMContentLoaded", function () {

    console.log("Techora Shop JS Loaded Successfully");

    // ==============================
    // ELEMENTS
    // ==============================

    const productGrid = document.querySelector(".shop-products-grid");

    const productCards = Array.from(
        document.querySelectorAll(".shop-product-card")
    );

    const categoryButtons = document.querySelectorAll(".category-filter");

    const productsCount = document.getElementById("productsCount");

    const maxPrice = document.getElementById("maxPrice");

    const maxPriceLabel = document.getElementById("maxPriceLabel");

    const emptyMessage = document.getElementById("emptyMessage");

    // Search input from old HTML
    const searchInput = document.querySelector(".shop-search input");

    // Sorting select from old HTML
    const sortSelect = document.querySelector(".shop-toolbar select");


    console.log("Products:", productCards.length);
    console.log("Categories:", categoryButtons.length);


    // Check required elements
    if (!productCards.length || !categoryButtons.length || !maxPrice) {

        console.error(
            "Shop elements are missing. Check HTML class names and IDs."
        );

        return;
    }


    // ==============================
    // VARIABLES
    // ==============================

    let selectedCategory = "All";

    let selectedMaxPrice = Number(maxPrice.value);

    let searchText = "";

    const originalOrder = [...productCards];


    // ==============================
    // FILTER PRODUCTS
    // ==============================

    function filterProducts() {

        let visibleCount = 0;

        productCards.forEach(function (card) {

            const category = card.dataset.category || "";

            const price = Number(card.dataset.price);

            const name = (
                card.dataset.name ||
                card.querySelector("h3")?.textContent ||
                ""
            ).toLowerCase();

            // Category filter
            const categoryMatch =
                selectedCategory === "All" ||
                category === selectedCategory;

            // Price filter
            const priceMatch = price <= selectedMaxPrice;

            // Search filter
            const searchMatch = name.includes(searchText);

            // Final result
            const showProduct =
                categoryMatch && priceMatch && searchMatch;

            card.style.display = showProduct ? "" : "none";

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

            emptyMessage.style.display =
                visibleCount === 0 ? "block" : "none";

        }

        console.log("Visible products:", visibleCount);

    }


    // ==============================
    // CATEGORY FILTER
    // ==============================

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


    // ==============================
    // MAX PRICE FILTER
    // ==============================

    maxPrice.addEventListener("input", function () {

        selectedMaxPrice = Number(this.value);

        if (maxPriceLabel) {

            maxPriceLabel.textContent =
                `$${selectedMaxPrice}`;

        }

        filterProducts();

    });


    // ==============================
    // SEARCH PRODUCTS
    // ==============================

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            searchText = this.value.trim().toLowerCase();

            filterProducts();

        });

    }


    // ==============================
    // SORT PRODUCTS
    // ==============================

    if (sortSelect && productGrid) {

        sortSelect.addEventListener("change", function () {

            const selectedSort =
                this.options[this.selectedIndex].textContent;

            let sortedProducts = [...productCards];

            if (selectedSort.includes("Low to High")) {

                sortedProducts.sort(function (a, b) {

                    return Number(a.dataset.price) -
                        Number(b.dataset.price);

                });

            }

            else if (selectedSort.includes("High to Low")) {

                sortedProducts.sort(function (a, b) {

                    return Number(b.dataset.price) -
                        Number(a.dataset.price);

                });

            }

            else {

                sortedProducts = [...originalOrder];

            }

            // Reorder products in HTML
            sortedProducts.forEach(function (card) {

                productGrid.appendChild(card);

            });

        });

    }


    // ==============================
    // CATEGORY FROM URL
    // ==============================

    const params = new URLSearchParams(window.location.search);

    const categoryFromURL = params.get("category");

    if (categoryFromURL) {

        const button = [...categoryButtons].find(function (btn) {

            return (
                btn.dataset.category.toLowerCase() ===
                categoryFromURL.toLowerCase()
            );

        });

        if (button) {

            button.click();

        }

    }


    // ==============================
    // ADD TO CART
    // ==============================

    document.querySelectorAll(".shop-add-cart").forEach(function (button) {

        button.addEventListener("click", function () {

            this.textContent = "Added ✓";

            this.classList.add("added");

            console.log("Product added to cart");

        });

    });


    // ==============================
    // PRODUCT MODAL
    // ==============================

    const productModal = document.getElementById("productModal");

    const modalImage = document.getElementById("modalImage");

    const modalName = document.getElementById("modalName");

    const modalCategory = document.getElementById("modalCategory");

    const modalRating = document.getElementById("modalRating");

    const modalPrice = document.getElementById("modalPrice");

    const modalClose = document.getElementById("modalClose");

    const modalBackdrop = document.getElementById("modalBackdrop");


    // Open modal
    document.querySelectorAll(".shop-view").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = this.closest(".shop-product-card");

            if (!card || !productModal) return;

            if (modalImage) {

                modalImage.src = card.dataset.image;

                modalImage.alt = card.dataset.name;

            }

            if (modalName) {

                modalName.textContent = card.dataset.name;

            }

            if (modalCategory) {

                modalCategory.textContent = card.dataset.category;

            }

            if (modalRating) {

                modalRating.textContent =
                    `⭐ ${card.dataset.rate} (${card.dataset.reviews} reviews)`;

            }

            if (modalPrice) {

                modalPrice.textContent =
                    `$${card.dataset.price}`;

            }

            productModal.classList.add("open");

        });

    });


    // Close modal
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


    // Close modal with Escape key
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeModal();

        }

    });


    // ==============================
    // INITIAL SETTINGS
    // ==============================

    if (maxPriceLabel) {

        maxPriceLabel.textContent = `$${selectedMaxPrice}`;

    }

    filterProducts();

});

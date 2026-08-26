// ============================================
// PRODUCT DATA
// ============================================

const products = [

    {
        id: 1,
        name: "Classic T-Shirt",
        category: "fashion",
        price: 799,
        oldPrice: 1199,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 2,
        name: "Premium Sneakers",
        category: "shoes",
        price: 2499,
        oldPrice: 3499,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 3,
        name: "Smart Watch",
        category: "electronics",
        price: 3999,
        oldPrice: 4999,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 4,
        name: "Leather Backpack",
        category: "accessories",
        price: 1799,
        oldPrice: 2499,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 5,
        name: "Denim Jacket",
        category: "fashion",
        price: 2199,
        oldPrice: 2999,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 6,
        name: "Wireless Headphones",
        category: "electronics",
        price: 2999,
        oldPrice: 3999,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 7,
        name: "Running Shoes",
        category: "shoes",
        price: 1999,
        oldPrice: 2799,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 8,
        name: "Classic Sunglasses",
        category: "accessories",
        price: 999,
        oldPrice: 1499,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 9,
        name: "Casual Hoodie",
        category: "fashion",
        price: 1599,
        oldPrice: 2199,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 10,
        name: "Modern Backpack",
        category: "accessories",
        price: 1299,
        oldPrice: 1799,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 11,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 1999,
        oldPrice: 2999,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 12,
        name: "Sport Shoes",
        category: "shoes",
        price: 2299,
        oldPrice: 3199,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80"
    }

];


// ============================================
// VARIABLES
// ============================================

let cart = [];

let selectedCategory = "all";

const productGrid =
    document.getElementById("productGrid");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");


// ============================================
// DISPLAY PRODUCTS
// ============================================

function displayProducts(productList) {

    productGrid.innerHTML = "";

    if (productList.length === 0) {

        productGrid.innerHTML = `
            <div style="
                grid-column:1/-1;
                text-align:center;
                padding:50px;
            ">
                <h3>No products found</h3>
                <p>Try another search.</p>
            </div>
        `;

        return;
    }


    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <button
                    class="wishlist"
                    onclick="toggleWishlist(this)"
                >
                    <i class="fa-regular fa-heart"></i>
                </button>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <div class="rating">

                    ${createStars(product.rating)}

                    <span>
                        (${product.rating})
                    </span>

                </div>

                <div class="price">

                    <span class="current-price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </span>

                    <span class="old-price">
                        ₹${product.oldPrice.toLocaleString("en-IN")}
                    </span>

                </div>

                <button
                    class="add-cart"
                    onclick="addToCart(${product.id})"
                >
                    <i class="fa-solid fa-cart-plus"></i>
                    Add To Cart
                </button>

            </div>

        `;

        productGrid.appendChild(card);

    });

}


// ============================================
// CREATE STARS
// ============================================

function createStars(rating) {

    let stars = "";

    for (let i = 1; i <= 5; i++) {

        if (rating >= i) {

            stars +=
                `<i class="fa-solid fa-star"></i>`;

        } else {

            stars +=
                `<i class="fa-regular fa-star"></i>`;

        }

    }

    return stars;
}


// ============================================
// FILTER PRODUCTS
// ============================================

function filterProducts(category) {

    selectedCategory = category;

    let filteredProducts;

    if (category === "all") {

        filteredProducts = products;

    } else {

        filteredProducts =
            products.filter(
                product =>
                    product.category === category
            );

    }

    displayProducts(filteredProducts);

}


// ============================================
// FILTER BUTTONS
// ============================================

document.querySelectorAll(".filter")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".filter")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            filterProducts(
                button.dataset.category
            );

        });

    });


// ============================================
// CATEGORY CARDS
// ============================================

document.querySelectorAll(".category-card")
    .forEach(button => {

        button.addEventListener("click", () => {

            const category =
                button.dataset.category;

            document
                .querySelectorAll(".filter")
                .forEach(btn => {

                    btn.classList.remove("active");

                    if (
                        btn.dataset.category === category
                    ) {
                        btn.classList.add("active");
                    }

                });

            filterProducts(category);

            document
                .getElementById("products")
                .scrollIntoView({
                    behavior: "smooth"
                });

        });

    });


// ============================================
// SORT PRODUCTS
// ============================================

document
    .getElementById("sortProducts")
    .addEventListener("change", function () {

        let filtered;

        if (selectedCategory === "all") {

            filtered = [...products];

        } else {

            filtered =
                products.filter(
                    product =>
                        product.category ===
                        selectedCategory
                );

        }


        if (this.value === "low") {

            filtered.sort(
                (a, b) =>
                    a.price - b.price
            );

        }


        if (this.value === "high") {

            filtered.sort(
                (a, b) =>
                    b.price - a.price
            );

        }


        if (this.value === "rating") {

            filtered.sort(
                (a, b) =>
                    b.rating - a.rating
            );

        }


        displayProducts(filtered);

    });


// ============================================
// ADD TO CART
// ============================================

function addToCart(productId) {

    const product =
        products.find(
            product =>
                product.id === productId
        );

    const existing =
        cart.find(
            item =>
                item.id === productId
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }


    updateCart();

    openCart();

}


// ============================================
// UPDATE CART
// ============================================

function updateCart() {

    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <h3>Your cart is empty</h3>

                <p>
                    Add some products to get started.
                </p>

            </div>

        `;

    }


    let total = 0;

    let count = 0;


    cart.forEach(item => {

        total +=
            item.price * item.quantity;

        count += item.quantity;


        const cartItem =
            document.createElement("div");

        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-info">

                <h4>
                    ${item.name}
                </h4>

                <div class="cart-item-price">

                    ₹${item.price.toLocaleString("en-IN")}

                </div>

                <div class="quantity">

                    <button
                        onclick="changeQuantity(
                            ${item.id},
                            -1
                        )"
                    >
                        -
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="changeQuantity(
                            ${item.id},
                            1
                        )"
                    >
                        +
                    </button>

                    <button
                        class="remove-item"
                        onclick="removeFromCart(
                            ${item.id}
                        )"
                    >
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>

            </div>

        `;

        cartItems.appendChild(cartItem);

    });


    cartCount.textContent = count;

    cartTotal.textContent =
        `₹${total.toLocaleString("en-IN")}`;

}


// ============================================
// CHANGE QUANTITY
// ============================================

function changeQuantity(productId, amount) {

    const item =
        cart.find(
            item =>
                item.id === productId
        );

    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                item =>
                    item.id !== productId
            );

    }


    updateCart();

}


// ============================================
// REMOVE PRODUCT
// ============================================

function removeFromCart(productId) {

    cart =
        cart.filter(
            item =>
                item.id !== productId
        );

    updateCart();

}


// ============================================
// WISHLIST
// ============================================

function toggleWishlist(button) {

    button.classList.toggle("active");

    const icon =
        button.querySelector("i");

    if (
        button.classList.contains("active")
    ) {

        icon.classList.remove(
            "fa-regular"
        );

        icon.classList.add(
            "fa-solid"
        );

    } else {

        icon.classList.remove(
            "fa-solid"
        );

        icon.classList.add(
            "fa-regular"
        );

    }

}


// ============================================
// CART SIDEBAR
// ============================================

const cartSidebar =
    document.getElementById("cartSidebar");

const cartOverlay =
    document.getElementById("cartOverlay");


document
    .getElementById("cartBtn")
    .addEventListener(
        "click",
        openCart
    );


document
    .getElementById("closeCart")
    .addEventListener(
        "click",
        closeCart
    );


cartOverlay.addEventListener(
    "click",
    closeCart
);


function openCart() {

    cartSidebar.classList.add("active");

    cartOverlay.classList.add("active");

}


function closeCart() {

    cartSidebar.classList.remove("active");

    cartOverlay.classList.remove("active");

}


// ============================================
// MOBILE MENU
// ============================================

const menuBtn =
    document.getElementById("menuBtn");

const navbar =
    document.getElementById("navbar");


menuBtn.addEventListener(
    "click",
    () => {

        navbar.classList.toggle("active");

    }
);


// ============================================
// SEARCH
// ============================================

const searchBtn =
    document.getElementById("searchBtn");

const searchContainer =
    document.getElementById("searchContainer");

const closeSearch =
    document.getElementById("closeSearch");

const searchInput =
    document.getElementById("searchInput");


searchBtn.addEventListener(
    "click",
    () => {

        searchContainer.classList.add("active");

        searchInput.focus();

    }
);


closeSearch.addEventListener(
    "click",
    () => {

        searchContainer.classList.remove(
            "active"
        );

        searchInput.value = "";

        filterProducts(selectedCategory);

    }
);


searchInput.addEventListener(
    "input",
    () => {

        const searchTerm =
            searchInput.value
                .toLowerCase()
                .trim();


        let filtered =
            products.filter(product =>
                product.name
                    .toLowerCase()
                    .includes(searchTerm)
            );


        if (selectedCategory !== "all") {

            filtered =
                filtered.filter(
                    product =>
                        product.category ===
                        selectedCategory
                );

        }


        displayProducts(filtered);

    }
);


// ============================================
// NEWSLETTER
// ============================================

document
    .getElementById("newsletterForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            alert(
                "Thank you for subscribing!"
            );

            this.reset();

        }
    );


// ============================================
// CHECKOUT
// ============================================

document
    .getElementById("checkoutBtn")
    .addEventListener(
        "click",
        () => {

            if (cart.length === 0) {

                alert(
                    "Your cart is empty!"
                );

                return;

            }


            alert(
                "Checkout functionality will be connected to the backend later."
            );

        }
    );


// ============================================
// SCROLL TO PRODUCTS
// ============================================

function scrollToProducts() {

    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ============================================
// INITIAL LOAD
// ============================================

displayProducts(products);
updateCart();
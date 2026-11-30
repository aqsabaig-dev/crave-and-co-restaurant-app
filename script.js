/* =====================================
   1. MENU & DEALS DATA
===================================== */

const foods = [
    {
        id: 1,
        name: "Alfredo Fettuccine",
        category: "Italian",
        price: 1036,
        description: "Creamy parmesan sauce with grilled chicken and pasta.",
        image: "https://assets.indolj.io/upload/1749404438-DSC09790.JPG?q=10"
    },
    {
        id: 2,
        name: "Chicken Chowmein",
        category: "Italian",
        price: 521,
        description: "Stir-fried noodles with chicken and crisp vegetables.",
        image: "https://assets.indolj.io/upload/1752779236-CHICKEN%20CHOWMEIN.JPG?q=10"
    },
    {
        id: 3,
        name: "Singaporean Rice",
        category: "Italian",
        price: 556,
        description: "Flavorful rice topped with saucy chicken and noodles.",
        image: "https://assets.indolj.io/upload/1752780232-804%20SINGAPOREAN%20RICE.JPG?q=10"
    },
    {
        id: 4,
        name: "Chicken Tikka",
        category: "BBQ",
        price: 556,
        description: "Chargrilled spiced chicken piece served fresh.",
        image: "https://assets.indolj.io/upload/1746736392-998%20CHICKEN%20TIKKA%20(CHEST).JPG?q=10"
    },
    {
        id: 5,
        name: "Classic Beef Burger",
        category: "Burgers",
        price: 600,
        description: "Grilled patty with cheese slice, lettuce, sauce, fries & coleslaw.",
        image: "https://assets.indolj.io/upload/1746824894-211%20TEXAS%20BEEF%20BURGER.JPG?q=10"
    },
    {
        id: 6,
        name: "Double Patty Cheese Burger",
        category: "Burgers",
        price: 940,
        description: "Double beef patty, melted cheese, fries and slaw.",
        image: "https://assets.indolj.io/upload/1746824990-202%20CLASSIC%20BEEF%20BURGER%20(2).JPG?q=10"
    },
    {
        id: 7,
        name: "Crispy Zinger Burger",
        category: "Burgers",
        price: 945,
        description: "Crispy chicken fillet, lettuce, and creamy sauce.",
        image: "https://assets.indolj.io/upload/1752776788-CRISPY%20ZINGER%20BURGER.JPG?q=10"
    },
    {
        id: 8,
        name: "Club Sandwich",
        category: "Sandwiches",
        price: 600,
        description: "Chicken breast sandwiched with cheese slice, egg and vegetables.",
        image: "https://assets.indolj.io/upload/1749482056-CLUB%202-JUNE-2025%20(3).JPG?q=10"
    }
];

const deals = [
    {
        id: 101,
        name: "Online Deal 01",
        price: 600,
        description: "Serves 1 OR 2 --- Any Two Chicken Rolls of Your Choice",
        image: "https://assets.indolj.io/upload/1752784689-ONLINE%20DEAL%2001-.jpg?q=10"
    },
    {
        id: 102,
        name: "Online Deal 02",
        price: 940,
        description: "Serves 1 OR 2 --- Chicken Tikka (Leg), Chicken Boti Roll & Paratha",
        image: "https://assets.indolj.io/upload/1752784716-ONLINE%20DEAL%2002.JPG?q=10"
    },
    {
        id: 103,
        name: "Online Deal 03",
        price: 895,
        description: "Serves 1 OR 2 --- Zinger Burger (Value), Any Chicken Roll & Drink",
        image: "https://assets.indolj.io/upload/1752784743-ONLINE%20DEAL%2003.JPG?q=10"
    },
    {
        id: 104,
        name: "Online Deal 04",
        price: 945,
        description: "Serves 1 OR 2 --- BBQ Chicken Burger (Value) & Chicken Chowmein (Value)",
        image: "https://assets.indolj.io/upload/1752784763-ONLINE%20DEAL%2004%20(2).JPG?q=10"
    }
];

/* =====================================
   2. HERO SLIDER DATA
===================================== */

const heroSlides = [
    {
        image: "h1.png",
        title: "Taste The Difference",
        subtitle: "Fresh flavours, unforgettable moments."
    },
    {
        image: "h2.png",
        title: "Made With Love",
        subtitle: "Delicious food made fresh every day."
    },
    {
        image: "https://assets.indolj.io/upload/1752784716-ONLINE%20DEAL%2002.JPG?q=10",
        title: "Food Worth Sharing",
        subtitle: "Bring everyone together with great food."
    }
];

let currentSlide = 0;

/* =====================================
   3. SELECT ELEMENTS & STATE
===================================== */

const popularGrid = document.getElementById("popularGrid");
const dealSections = document.getElementById("dealSections");

let cart = [];
let selectedProduct = null;

/* =====================================
   4. TOAST MESSAGE
===================================== */

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

/* =====================================
   5. FOOD & DEAL DISPLAY
===================================== */

function renderFoods() {
    if (!popularGrid) return;

    if (foods.length === 0) {
        popularGrid.innerHTML = "<p>No products available.</p>";
        return;
    }

    popularGrid.innerHTML = foods.slice(0, 4).map(food => `
        <div class="product-card">
            <div class="product-image">
                <img src="${food.image}" alt="${food.name}" onerror="this.style.display='none'">
            </div>
            <div class="product-info">
                <h3>${food.name}</h3>
                <p>${food.description}</p>
                <div class="price-row">
                    <strong>Rs. ${food.price.toLocaleString()}</strong>
                    <button type="button" class="add-btn" onclick="addToCart(${food.id})">+</button>
                </div>
                <button type="button" class="text-link" onclick="openProductModal(${food.id})">
                    View Details
                </button>
            </div>
        </div>
    `).join("");

    popularGrid.querySelectorAll(".product-card").forEach((card, index) => {
        card.addEventListener("click", event => {
            if (event.target.closest("button")) return;
            openProductModal(foods[index].id);
        });
    });
}

function renderDeals() {
    if (!dealSections) return;

    dealSections.innerHTML = deals.map(deal => `
        <div class="deal-card">
            <div>
                <h3>${deal.name}</h3>
                <p>${deal.description}</p>
                <strong>Rs. ${deal.price.toLocaleString()}</strong>
            </div>
            <img src="${deal.image}" alt="${deal.name}" onerror="this.style.display='none'">
            <button type="button" class="add-btn" onclick="addDealToCart(${deal.id})">+</button>
        </div>
    `).join("");
}

/* =====================================
   6. ADD TO CART & STATIC BUTTONS
===================================== */

function addItemToCart(itemObj) {
    if (!itemObj) return;

    const existingItem = cart.find(item => item.id === itemObj.id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...itemObj,
            quantity: 1
        });
    }

    updateCart();
    showToast(`${itemObj.name} added to cart!`);
}

function addToCart(id) {
    const product = foods.find(food => food.id === id);
    addItemToCart(product);
}

function addDealToCart(id) {
    const deal = deals.find(item => item.id === id);
    addItemToCart(deal);
}

function bindStaticAddButtons() {
    document.querySelectorAll(".food-card .plus-btn").forEach((btn, idx) => {
        btn.addEventListener("click", e => {
            e.stopPropagation();
            const item = foods[idx];
            if (item) addItemToCart(item);
        });
    });

    document.querySelectorAll(".deal-row-card .plus-btn-sm").forEach((btn, idx) => {
        btn.addEventListener("click", e => {
            e.stopPropagation();
            const card = btn.closest(".deal-row-card");
            const title = card?.querySelector("h4")?.textContent.trim() || `Item ${idx + 1}`;
            const priceText = card?.querySelector(".deal-price")?.textContent.replace(/[^\d]/g, "") || "0";
            const imgSrc = card?.querySelector("img")?.getAttribute("src") || "";

            addItemToCart({
                id: `static-${idx + 1}`,
                name: title,
                price: Number(priceText),
                image: imgSrc
            });
        });
    });
}

/* =====================================
   7. UPDATE & TOGGLE CART
===================================== */

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    const cartCount = document.getElementById("cartCount");

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cartCount) cartCount.textContent = totalItems;
    if (cartTotal) cartTotal.textContent = `Rs. ${totalPrice.toLocaleString()}`;
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty!</h3>
                <p>Add something delicious to get started.</p>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-line">
            <img src="${item.image}" alt="${item.name}">
            <div>
                <h4>${item.name}</h4>
                <small>Rs. ${item.price.toLocaleString()}</small>
                <div class="qty-controls">
                    <button type="button" onclick="changeQuantity('${item.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button type="button" onclick="changeQuantity('${item.id}', 1)">+</button>
                </div>
            </div>
            <strong>Rs. ${(item.price * item.quantity).toLocaleString()}</strong>
        </div>
    `).join("");
}

function changeQuantity(id, change) {
    const item = cart.find(product => String(product.id) === String(id));
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(product => String(product.id) !== String(id));
    }
    updateCart();
}

function openCart() {
    document.getElementById("cartDrawer")?.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    document.getElementById("cartDrawer")?.classList.remove("open");
    document.body.style.overflow = "";
}

document.getElementById("cartOpen")?.addEventListener("click", openCart);
document.getElementById("cartClose")?.addEventListener("click", closeCart);
document.getElementById("cartDrawer")?.addEventListener("click", event => {
    if (event.target.id === "cartDrawer") closeCart();
});

/* =====================================
   8. PRODUCT DETAIL MODAL
===================================== */

function openProductModal(id) {
    const product = foods.find(food => food.id === id);
    if (!product) return;

    selectedProduct = product;
    const modal = document.getElementById("productModal");
    if (!modal) return;

    const image = modal.querySelector("img");
    const title = modal.querySelector("h2");
    const description = modal.querySelector("p");
    const price = modal.querySelector("strong");

    if (image) {
        image.src = product.image;
        image.alt = product.name;
    }
    if (title) title.textContent = product.name;
    if (description) description.textContent = product.description;
    if (price) price.textContent = `Rs. ${product.price.toLocaleString()}`;

    modal.classList.add("open");
}

function closeProductModal() {
    document.getElementById("productModal")?.classList.remove("open");
}

function addSelectedProduct() {
    if (!selectedProduct) return;
    addToCart(selectedProduct.id);
    closeProductModal();
}

/* =====================================
   9. HAMBURGER MENU & DROPDOWN
===================================== */

const menuOpen = document.getElementById("menuOpen");
const navDrawer = document.getElementById("navDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerClose = document.getElementById("drawerClose");

function openMenu() {
    navDrawer?.classList.add("active");
    drawerOverlay?.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    navDrawer?.classList.remove("active");
    drawerOverlay?.classList.remove("active");
    document.body.style.overflow = "";
}

menuOpen?.addEventListener("click", openMenu);
drawerClose?.addEventListener("click", closeMenu);
drawerOverlay?.addEventListener("click", closeMenu);

document.querySelectorAll(".dropdown-toggle").forEach(button => {
    button.addEventListener("click", () => {
        button.classList.toggle("open");
        const submenu = button.nextElementSibling;
        if (submenu && submenu.classList.contains("sub-menu")) {
            submenu.classList.toggle("open");
        }
    });
});

document.querySelectorAll(".nav-drawer a").forEach(link => {
    link.addEventListener("click", () => {
        closeMenu();
    });
});

/* =====================================
   10. HERO SLIDER & DOTS
===================================== */

function showSlide(index) {
    const heroPhoto = document.querySelector(".hero-photo");
    const heroTitle = document.querySelector(".hero-copy h1");
    const heroSubtitle = document.querySelector(".hero-sub");

    if (!heroPhoto) return;

    currentSlide = (index + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[currentSlide];

    heroPhoto.style.backgroundImage = `url("${slide.image}")`;
    if (heroTitle) heroTitle.textContent = slide.title;
    if (heroSubtitle) heroSubtitle.textContent = slide.subtitle;

    document.querySelectorAll(".slide-dots button").forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });
}

document.querySelector(".slider-arrow.prev")?.addEventListener("click", () => showSlide(currentSlide - 1));
document.querySelector(".slider-arrow.next")?.addEventListener("click", () => showSlide(currentSlide + 1));

const slideDots = document.querySelector(".slide-dots");
if (slideDots) {
    slideDots.innerHTML = heroSlides.map((_, index) => `
        <button type="button" class="${index === 0 ? "active" : ""}"
            aria-label="Go to slide ${index + 1}"
            data-slide="${index}">
        </button>
    `).join("");

    slideDots.querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {
            showSlide(Number(button.dataset.slide));
        });
    });
}

let sliderInterval = setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);

document.querySelector(".hero-wrap")?.addEventListener("mouseenter", () => {
    clearInterval(sliderInterval);
});

document.querySelector(".hero-wrap")?.addEventListener("mouseleave", () => {
    sliderInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);
});

/* =====================================
   11. SEARCH FUNCTIONALITY
===================================== */

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

function searchFood() {
    if (!searchInput || !searchResults) return;

    const searchValue = searchInput.value.toLowerCase().trim();
    if (!searchValue) {
        searchResults.classList.remove("show");
        searchResults.innerHTML = "";
        return;
    }

    const results = foods.filter(food =>
        food.name.toLowerCase().includes(searchValue) ||
        food.category.toLowerCase().includes(searchValue)
    );

    searchResults.classList.add("show");

    if (results.length === 0) {
        searchResults.innerHTML = `<p style="padding:15px;">No food items found.</p>`;
        return;
    }

    searchResults.innerHTML = results.map(food => `
        <button type="button" class="search-result" data-id="${food.id}">
            <img src="${food.image}" alt="${food.name}">
            <span>
                <b>${food.name}</b>
                <small>Rs. ${food.price.toLocaleString()}</small>
            </span>
        </button>
    `).join("");

    searchResults.querySelectorAll(".search-result").forEach(button => {
        button.addEventListener("click", () => {
            openProductModal(Number(button.dataset.id));
            searchResults.classList.remove("show");
            searchInput.value = "";
        });
    });
}

searchInput?.addEventListener("input", searchFood);
document.getElementById("searchButton")?.addEventListener("click", searchFood);

document.addEventListener("click", event => {
    if (!event.target.closest(".search-box")) {
        searchResults?.classList.remove("show");
    }
});

/* =====================================
   12. RESERVATION MODAL & FORM
===================================== */

const reservationModal = document.getElementById("reservationModal");

function openReservation() {
    if (reservationModal) {
        reservationModal.classList.add("open");
        document.body.style.overflow = "hidden";
        if (typeof closeMenu === "function") closeMenu();
    }
}

function closeReservation() {
    reservationModal?.classList.remove("open");
    document.body.style.overflow = "";
}

document.querySelectorAll(
    "#reservationOpen, #reservationBtn, #drawerReservation, .reservation-trigger, .reservation-btn"
).forEach(button => {
    button.addEventListener("click", function(event) {
        event.preventDefault();
        openReservation();
    });
});

document.querySelectorAll("#reservationModal .modal-close").forEach(button => {
    button.addEventListener("click", closeReservation);
});

reservationModal?.addEventListener("click", function(event) {
    if (event.target === reservationModal) {
        closeReservation();
    }
});

const reservationForm = document.getElementById("reservationForm");
reservationForm?.addEventListener("submit", async event => {
    event.preventDefault();

    const formData = new FormData(reservationForm);
    const payload = {
        full_name: String(formData.get("name") || "").trim(),
        phone: String(formData.get("phone") || "").trim(),
        reservation_date: String(formData.get("date") || "").trim(),
        guests: formData.get("guests") || 2,
        notes: String(formData.get("notes") || "").trim()
    };

    if (!payload.full_name || !payload.phone || !payload.reservation_date) {
        showToast("Please fill in all required fields.");
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/reservations", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            showToast(data.message || "Could not save reservation.");
            return;
        }

        showToast("Reservation request submitted!");
        reservationForm.reset();
        setTimeout(closeReservation, 1200);
    } catch (error) {
        console.error("Reservation submit error:", error);
        showToast("Cannot reach server. Please make sure backend is running.");
    }
});

/* =====================================
   13. CHECKOUT MODAL & ORDER SUBMISSION
===================================== */

const checkoutModal = document.getElementById("checkoutModal");
const checkoutForm = document.getElementById("checkoutForm");
const DELIVERY_CHARGES = 150;

function updateCheckoutSummary() {
    const subtotalEl = document.getElementById("checkoutSubtotal");
    const deliveryEl = document.getElementById("checkoutDelivery");
    const grandTotalEl = document.getElementById("checkoutGrandTotal");

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = subtotal > 0 ? DELIVERY_CHARGES : 0;
    const grandTotal = subtotal + delivery;

    if (subtotalEl) subtotalEl.textContent = `Rs. ${subtotal.toLocaleString()}`;
    if (deliveryEl) deliveryEl.textContent = `Rs. ${delivery.toLocaleString()}`;
    if (grandTotalEl) grandTotalEl.textContent = `Rs. ${grandTotal.toLocaleString()}`;
}

function openCheckout() {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }

    updateCheckoutSummary();
    closeCart();
    checkoutModal?.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeCheckout() {
    checkoutModal?.classList.remove("open");
    document.body.style.overflow = "";
}

document.getElementById("checkoutBtn")?.addEventListener("click", openCheckout);
document.getElementById("checkoutClose")?.addEventListener("click", closeCheckout);

checkoutModal?.addEventListener("click", event => {
    if (event.target === checkoutModal) {
        closeCheckout();
    }
});

checkoutForm?.addEventListener("submit", async event => {
    event.preventDefault();

    const data = new FormData(checkoutForm);
    const customerName = data.get("customerName")?.toString().trim();
    const customerPhone = data.get("customerPhone")?.toString().trim();
    const customerAddress = data.get("customerAddress")?.toString().trim();

    if (!customerName || !customerPhone || !customerAddress) {
        showToast("Please fill in all required fields.");
        return;
    }

    if (!Array.isArray(cart) || cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }

    const orderPayload = {
        customer_name: customerName,
        phone: customerPhone,
        address: customerAddress,
        items: cart.map(item => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity
        }))
    };

    try {
        const response = await fetch("http://localhost:5000/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(orderPayload)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            showToast(result.message || "Could not place order.");
            return;
        }

        cart = [];
        updateCart();
        updateCheckoutSummary();
        checkoutForm.reset();
        closeCheckout();
        showToast(`Order #${result.orderId} placed! Thank you, ${customerName}.`);
    } catch (error) {
        console.error("Order submit error:", error);
        showToast("Cannot reach server. Please make sure backend is running.");
    }
});


/* =====================================
   14. INITIALIZE WEBSITE
===================================== */

document.addEventListener("DOMContentLoaded", () => {
    renderFoods();
    renderDeals();
    bindStaticAddButtons();
    updateCart();
    showSlide(0);
    console.log("Crave & Co. Website Loaded Successfully!");
});

/* =====================================
15. SUPPORT & REFUND REQUEST FORM
===================================== */

const supportForm = document.querySelector("form#supportForm, form#refundForm , form#refundRequestForm");

function showSupportStatus(message, isSuccess = true) {
    if (typeof showToast === "function") {
        showToast(message);
    }

    let box = document.getElementById("supportStatusBox");
    if (!box && supportForm) {
        box = document.createElement("div");
        box.id = "supportStatusBox";
        box.style.marginTop = "14px";
        box.style.padding = "12px 16px";
        box.style.borderRadius = "10px";
        box.style.fontSize = "14px";
        box.style.fontWeight = "500";
        supportForm.appendChild(box);
    }

    if (box) {
        box.textContent = message;
        box.style.backgroundColor = isSuccess ? "#e6f4ea" : "#fce8e6";
        box.style.color = isSuccess ? "#137333" : "#c5221f";
        box.style.border = isSuccess ? "1px solid #34a853" : "1px solid #ea4335";
    }
}

supportForm?.addEventListener("submit", async event => {
    event.preventDefault();

    const formData = new FormData(supportForm);
    const fields = Array.from(supportForm.querySelectorAll("input, select, textarea"));

    const full_name = String(
        formData.get("full_name") ||
        formData.get("name") ||
        formData.get("fullName") ||
        fields.find(el => /name/i.test(el.id || el.name || el.placeholder || ""))?.value ||
        ""
    ).trim();

    const phone = String(
        formData.get("phone") ||
        formData.get("phoneNumber") ||
        formData.get("mobile") ||
        fields.find(el => el.type === "tel" || /phone|mobile/i.test(el.id || el.name || el.placeholder || ""))?.value ||
        ""
    ).trim();

    const order_ref = String(
        formData.get("order_ref") ||
        formData.get("order_reference") ||
        formData.get("orderRef") ||
        formData.get("order_id") ||
        formData.get("reference") ||
        fields.find(el => /order|ref|receipt/i.test(el.id || el.name || el.placeholder || ""))?.value ||
        ""
    ).trim();

    const request_type = String(
        formData.get("request_type") ||
        formData.get("requestType") ||
        formData.get("type") ||
        supportForm.querySelector("select")?.value ||
        ""
    ).trim();

    const message = String(
        formData.get("message") ||
        formData.get("details") ||
        supportForm.querySelector("textarea")?.value ||
        ""
    ).trim();

    if (!full_name || !phone || !request_type || !message) {
        showSupportStatus("Please fill in all required fields.", false);
        return;
    }

    showSupportStatus("Submitting your request...", true);

    try {
        const response = await fetch("http://localhost:5000/api/support-requests", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                full_name,
                phone,
                order_ref,
                request_type,
                message
            })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            showSupportStatus(data.message || "Could not submit request.", false);
            return;
        }

        showSupportStatus(`Request submitted successfully! (ID: ${data.requestId})`, true);
        supportForm.reset();
    } catch (error) {
        console.error("Support request error:", error);
        showSupportStatus("Cannot reach server (http://localhost:5000). Check backend.", false);
    }
});
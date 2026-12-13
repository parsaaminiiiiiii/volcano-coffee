/* ==========================================
   VOLCANO COFFEE MENU
========================================== */

const menuItems = [
    { category: "hot", section: "☕ قهوه", name: "اسپرسو سینگل", price: 110000 },
    { category: "hot", section: "☕ قهوه", name: "اسپرسو دبل", price: 135000 },
    { category: "hot", section: "☕ قهوه", name: "آمریکانو", price: 180000 },
    { category: "hot", section: "☕ قهوه", name: "لاته", price: 220000 },
    { category: "hot", section: "☕ قهوه", name: "لاته طعم دار", price: 250000 },
    { category: "hot", section: "☕ قهوه", name: "کارامل ماکیاتو", price: 250000 },
    { category: "hot", section: "☕ قهوه", name: "موکا", price: 280000 },
    { category: "hot", section: "☕ قهوه", name: "موکا نارگیل", price: 290000 },
    { category: "hot", section: "☕ قهوه", name: "موکا فندقی", price: 290000 },
    { category: "hot", section: "☕ قهوه", name: "کاپوچینو", price: 220000 },
    { category: "hot", section: "☕ قهوه", name: "کاپوچینو طعم دار ", price: 250000 },
    { category: "hot", section: "☕ قهوه", name: "کورتادو ", price: 200000 },
    { category: "hot", section: "☕ قهوه", name: "شیر نساکافه ", price: 220000 },
    { category: "hot", section: "☕ قهوه", name: "فرانسه ", price: 190000 },
    { category: "hot", section: "☕ قهوه", name: "دمی تجاری ", price: 280000 },
    { category: "hot", section: "☕ قهوه", name: "دمی تخصصی ", price: 280000 },

    { category: "cold", section: "🧊 نوشیدنی سرد", name: "آیس آمریکانو", price: 200000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "آیس لاته", price: 240000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "آیس لاته طعم دار", price: 270000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "آیس موکا", price: 300000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "آیس موکا نارگیل", price: 310000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "آیس موکا فندوق", price: 310000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "کلد برو ", price: 160000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "کلد برو شیر", price: 220000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "تونیک کلد برو", price: 180000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "هایپ کلد برو", price: 250000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "دالگونا", price: 180000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "کوک اسپرسو", price: 180000 },
    { category: "cold", section: "🧊 نوشیدنی سرد", name: "هایپ اسپرسو", price: 220000 },

    { category: "tea", section: "☕︎ نوشیدنی گرم", name: "چای", price: 110000 },
    { category: "tea", section: "☕︎ نوشیدنی گرم", name: "ماسالا", price: 240000 },
    { category: "tea", section: "☕︎ نوشیدنی گرم", name: "کرک", price: 240000 },
    { category: "tea", section: "☕︎ نوشیدنی گرم", name: "پسته زعفران", price: 270000 },
    { category: "tea", section: "☕︎ نوشیدنی گرم", name: "هات چاکلت", price: 270000 },
    { category: "tea", section: "☕︎ نوشیدنی گرم", name: "هات چاکلت بادام زمینی ", price: 290000 },
    { category: "tea", section: "☕︎ نوشیدنی گرم", name: "دمنوش", price: 130000 },

    { category: "shake", section: "🍨 شیک", name: "آفوگاتو", price: 160000 },
    { category: "shake", section: "🍨 شیک", name: "بادوم زمینی ", price: 240000 },
    { category: "shake", section: "🍨 شیک", name: "شیک نوتلا", price: 250000 },
    { category: "shake", section: "🍨 شیک", name: "شیک نارگیل", price: 270000 },
    { category: "shake", section: "🍨 شیک", name: "شیک قهوه دارچین", price: 290000 },
    { category: "shake", section: "🍨 شیک", name: "شیک موکا", price: 350000 },
    { category: "shake", section: "🍨 شیک", name: "شیک پسته", price: 350000 },

    { category: "dessert", section: "🍪 دسر", name: "کوکی", price: 100000 },
    { category: "dessert", section: "🍪 دسر", name: "پروتئین بار _ فیت بار", price: 100000 },
    { category: "dessert", section: "🍪 دسر", name: "کیک شکلات", price: 200000 },
    { category: "dessert", section: "🍪 دسر", name: "کیک موز و کارامل", price: 200000 },
    { category: "dessert", section: "🍪 دسر", name: "کیک توت فرنگی", price: 200000 },
    { category: "dessert", section: "🍪 دسر", name: "تیرامیسو", price: 180000 },
    { category: "dessert", section: "🍪 دسر", name: "چیز کیک انبه", price: 250000 },
    { category: "dessert", section: "🍪 دسر", name: "چیز کیک توت فرنگی ", price: 250000 },
    { category: "dessert", section: "🍪 دسر", name: "چیز کیک شکلاتی ", price: 250000 },
    { category: "dessert", section: "🍪 دسر", name: "کیک سه شیر ", price: 210000 }
];

const API_BASE_URL = "https://throbbing-waterfall-4005.volcanocoffee.workers.dev";
const CART_STORAGE_KEY = "volcanoCart";

/* ==========================================
   GREEN CART DESIGN
========================================== */

const cartStyles = document.createElement("style");

cartStyles.textContent = `
.add-to-cart-btn {
    margin: 10px 0;
    padding: 9px 16px;
    border: 1px solid rgba(57,223,160,.55);
    border-radius: 999px;
    cursor: pointer;
    background: linear-gradient(135deg,#087a50,#19b879);
    color: #04130c;
    font: inherit;
    font-weight: 700;
    box-shadow: 0 4px 14px rgba(32,201,135,.16);
    transition: transform .22s ease, box-shadow .22s ease, filter .22s ease;
}

.add-to-cart-btn:hover {
    transform: translateY(-2px);
    filter: brightness(1.08);
    box-shadow: 0 7px 20px rgba(32,201,135,.28);
}

.add-to-cart-btn:active {
    transform: translateY(0) scale(.98);
}

.cart-button {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 900;
    padding: 13px 18px;
    border: 1px solid rgba(57,223,160,.55);
    border-radius: 30px;
    background: linear-gradient(135deg,#087a50,#19b879);
    color: #04130c;
    cursor: pointer;
    font: inherit;
    font-weight: 700;
    box-shadow: 0 6px 22px rgba(32,201,135,.24);
    transition: transform .22s ease, box-shadow .22s ease, filter .22s ease;
}

.cart-button:hover {
    transform: translateY(-3px);
    filter: brightness(1.08);
    box-shadow: 0 9px 28px rgba(32,201,135,.34);
}

.cart-button span {
    display: inline-block;
    min-width: 22px;
    margin-right: 5px;
    padding: 2px 6px;
    border-radius: 20px;
    background: #eafff4;
    color: #075b3d;
    box-shadow: inset 0 0 0 1px rgba(8,122,80,.12);
}

.modal {
    display: none;
    position: fixed;
    inset: 0;
    z-index: 1000;
    align-items: center;
    justify-content: center;
    padding: 16px;
    background: #000b;
}

.modal-content {
    position: relative;
    width: min(100%, 480px);
    max-height: 85vh;
    overflow-y: auto;
    padding: 24px;
    border: 1px solid rgba(57,223,160,.22);
    border-radius: 16px;
    background: linear-gradient(145deg,#17231c,#101713);
    color: #fff;
    box-shadow: 0 0 28px rgba(32,201,135,.12), 0 10px 40px #0008;
}

.modal-content > button:first-child {
    float: left;
    border: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
    font-size: 20px;
}

.modal-content input,
.modal-content textarea {
    display: block;
    box-sizing: border-box;
    width: 100%;
    margin: 12px 0;
    padding: 12px;
    border: 1px solid #405b4c;
    border-radius: 10px;
    background: #18231c;
    color: #fff;
    font: inherit;
    transition: border-color .2s ease, box-shadow .2s ease;
}

.modal-content input:focus,
.modal-content textarea:focus {
    outline: none;
    border-color: #39dfa0;
    box-shadow: 0 0 0 3px rgba(57,223,160,.10);
}

.modal-content textarea {
    min-height: 85px;
    resize: vertical;
}

.modal-content button:disabled {
    opacity: .5;
    cursor: not-allowed;
}

#checkoutButton,
#checkoutForm button[type="submit"] {
    width: 100%;
    margin-top: 14px;
    padding: 12px;
    border: 1px solid rgba(57,223,160,.55);
    border-radius: 10px;
    background: linear-gradient(135deg,#087a50,#19b879);
    color: #04130c;
    cursor: pointer;
    font: inherit;
    font-weight: 700;
    box-shadow: 0 5px 16px rgba(32,201,135,.18);
    transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
}

#checkoutButton:hover,
#checkoutForm button[type="submit"]:hover {
    transform: translateY(-2px);
    filter: brightness(1.08);
    box-shadow: 0 8px 22px rgba(32,201,135,.28);
}

.cart-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid #444;
}

.cart-item-info {
    display: grid;
    gap: 6px;
}

.cart-item-controls {
    display: flex;
    align-items: center;
    gap: 8px;
}

.cart-item-controls button {
    padding: 5px 9px;
    border: 1px solid rgba(57,223,160,.35);
    border-radius: 8px;
    background: #1b2a21;
    color: #dfffee;
    cursor: pointer;
    transition: background .2s ease, border-color .2s ease, transform .2s ease;
}

.cart-item-controls button:hover {
    background: #244332;
    border-color: #39dfa0;
    transform: translateY(-1px);
}

.empty-cart {
    text-align: center;
    opacity: .8;
}

@media (max-width: 480px) {
    .cart-item {
        align-items: flex-start;
        flex-direction: column;
    }

    .cart-button {
        bottom: 12px;
        right: 12px;
    }
}
`;

document.head.appendChild(cartStyles);

/* ادامه در قسمت دوم */
/* ==========================================
   ELEMENTS
========================================== */

const menuContainer = document.getElementById("menuContainer");
const noResult = document.getElementById("noResult");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");

const cartButton = document.getElementById("cartButton");
const cartCount = document.getElementById("cartCount");
const cartModal = document.getElementById("cartModal");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const closeCart = document.getElementById("closeCart");

const checkoutButton = document.getElementById("checkoutButton");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotal = document.getElementById("checkoutTotal");

let currentCategory = "all";
let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem(CART_STORAGE_KEY) || "[]"
    );

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            item &&
            typeof item.name === "string" &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0 &&
            menuItems.some(product => product.name.trim() === item.name)
        );
    }
} catch {
    cart = [];
}

/* ==========================================
   HELPERS
========================================== */

function formatPrice(price) {
    return Number(price).toLocaleString("fa-IR");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function saveCart() {
    localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
    );
}

function getProduct(name) {
    return menuItems.find(
        item => item.name.trim() === name
    );
}

function getCartTotal() {
    return cart.reduce((total, item) => {
        const product = getProduct(item.name);

        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

/* ==========================================
   RENDER MENU
========================================== */

function renderMenu() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredItems = menuItems.filter(item => {
        const categoryMatch =
            currentCategory === "all" ||
            item.category === currentCategory;

        const searchMatch =
            item.name.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;
    });

    menuContainer.innerHTML = "";

    if (filteredItems.length === 0) {
        noResult.style.display = "block";
        return;
    }

    noResult.style.display = "none";

    const sections = {};

    filteredItems.forEach(item => {
        if (!sections[item.section]) {
            sections[item.section] = [];
        }

        sections[item.section].push(item);
    });

    Object.keys(sections).forEach(sectionName => {
        const section = document.createElement("section");
        section.className = "menu-section";

        section.innerHTML = `
            <div class="section-title">
                <h2>${escapeHTML(sectionName)}</h2>
                <div class="section-line"></div>
            </div>
        `;

        sections[sectionName].forEach(item => {
            const menuItem = document.createElement("div");
            menuItem.className = "menu-item";

            const safeName = escapeHTML(item.name.trim());

            menuItem.innerHTML = `
                <div class="item-name">${safeName}</div>

                <div class="price">
                    ${formatPrice(item.price)}
                    <span class="currency">تومان</span>
                </div>

                <button
                    class="add-to-cart-btn"
                    type="button"
                    data-product="${safeName}">
                    افزودن به سبد 🛒
                </button>
            `;

            section.appendChild(menuItem);
        });

        menuContainer.appendChild(section);
    });
}

/* ==========================================
   ADD TO CART
========================================== */

menuContainer.addEventListener("click", event => {
    const button = event.target.closest(".add-to-cart-btn");

    if (!button) return;

    const productName = button.dataset.product;

    const existingItem = cart.find(
        item => item.name === productName
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: productName,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

    button.textContent = "اضافه شد ✓";

    setTimeout(() => {
        button.textContent = "افزودن به سبد 🛒";
    }, 900);
});

/* ==========================================
   RENDER CART
========================================== */

function renderCart() {
    const totalCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalCount.toLocaleString("fa-IR");

    if (cart.length === 0) {
        cartItemsContainer.innerHTML =
            '<p class="empty-cart">سبد خرید شما خالی است.</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => {
            const product = getProduct(item.name);

            if (!product) return "";

            return `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <strong>${escapeHTML(item.name)}</strong>
                        <span>${formatPrice(product.price)} تومان</span>
                    </div>

                    <div class="cart-item-controls">
                        <button
                            type="button"
                            data-action="increase"
                            data-name="${escapeHTML(item.name)}">+</button>

                        <span>${item.quantity.toLocaleString("fa-IR")}</span>

                        <button
                            type="button"
                            data-action="decrease"
                            data-name="${escapeHTML(item.name)}">−</button>

                        <button
                            type="button"
                            data-action="remove"
                            data-name="${escapeHTML(item.name)}">حذف</button>
                    </div>
                </div>
            `;
        }).join("");
    }

    const total = getCartTotal();

    cartTotal.textContent = formatPrice(total);
    checkoutTotal.textContent = formatPrice(total);

    checkoutButton.disabled = cart.length === 0;
}

/* ==========================================
   CART CONTROLS
========================================== */

cartItemsContainer.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const name = button.dataset.name;
    const action = button.dataset.action;

    const item = cart.find(product => product.name === name);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.name !== name);
        }
    }

    if (action === "remove") {
        cart = cart.filter(product => product.name !== name);
    }

    saveCart();
    renderCart();
});

/* ==========================================
   MODALS
========================================== */

cartButton.addEventListener("click", () => {
    renderCart();
    cartModal.style.display = "flex";
});

closeCart.addEventListener("click", () => {
    cartModal.style.display = "none";
});

closeCheckout.addEventListener("click", () => {
    checkoutModal.style.display = "none";
});

cartModal.addEventListener("click", event => {
    if (event.target === cartModal) {
        cartModal.style.display = "none";
    }
});

checkoutModal.addEventListener("click", event => {
    if (event.target === checkoutModal) {
        checkoutModal.style.display = "none";
    }
});

checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) return;

    renderCart();

    checkoutTotal.textContent = formatPrice(getCartTotal());

    cartModal.style.display = "none";
    checkoutModal.style.display = "flex";
});
/* ==========================================
   SUBMIT ORDER TO BACKEND
========================================== */

checkoutForm.addEventListener("submit", async event => {
    event.preventDefault();

    if (cart.length === 0) {
        alert("سبد خرید شما خالی است.");
        return;
    }

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const customerNote =
        document.getElementById("customerNote").value.trim();

    if (!customerName || !customerPhone) {
        alert("لطفاً نام و شماره موبایل را وارد کنید.");
        return;
    }

    const submitButton =
        checkoutForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = "در حال ثبت سفارش...";

    try {
        const response = await fetch(`${API_BASE_URL}/api/orders`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                customerName,
                customerPhone,
                customerNote,
                items: cart.map(item => ({
                    name: item.name,
                    quantity: item.quantity
                }))
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "ثبت سفارش انجام نشد."
            );
        }

        const order = result.order;
        showPaymentStep(order);

    } catch (error) {
        console.error("Order error:", error);

        alert(
            "ثبت سفارش با خطا مواجه شد.\n" +
            (error.message || "لطفاً دوباره تلاش کنید.")
        );

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "ثبت سفارش";
    }
});

/* ==========================================
   CATEGORY BUTTONS
========================================== */

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        renderMenu();
    });
});

/* ==========================================
   SEARCH
========================================== */

searchInput.addEventListener("input", renderMenu);

/* ==========================================
   START
========================================== */

renderMenu();
renderCart();


/* CARD TRANSFER + RECEIPT UPLOAD */
function showPaymentStep(order) {
    checkoutForm.style.display = "none";
    const modalContent = checkoutModal.querySelector(".modal-content");
    let paymentStep = document.getElementById("paymentStep");
    if (!paymentStep) {
        paymentStep = document.createElement("section");
        paymentStep.id = "paymentStep";
        paymentStep.style.cssText = "clear:both;line-height:1.9;";
        modalContent.appendChild(paymentStep);
    }
    paymentStep.innerHTML = `
        <h2>پرداخت سفارش ☕</h2>
        <p>سفارش شما ثبت شد. برای تکمیل خرید، مبلغ زیر را کارت‌به‌کارت کنید.</p>
        <div style="background:#20372a;border:1px solid #39dfa0;border-radius:12px;padding:14px;margin:14px 0;">
            <small>مبلغ قابل پرداخت</small>
            <div style="font-size:23px;font-weight:800;color:#39dfa0;">${formatPrice(order.total)} تومان</div>
            <small>شماره سفارش: ${escapeHTML(order.orderId)}</small>
        </div>
        <div style="background:#18231c;border:1px solid #405b4c;border-radius:12px;padding:14px;margin:14px 0;">
            <small>شماره کارت مقصد</small>
            <div dir="ltr" style="font-size:20px;font-weight:800;letter-spacing:1px;">6219 8613 1825 3647</div>
            <button type="button" id="copyCardButton" class="add-to-cart-btn">کپی شماره کارت</button>
            <p style="margin:8px 0 0;">به نام: <strong>محمد مهدی محتاج</strong></p>
        </div>
        <label for="receiptFile" style="display:block;margin:14px 0 6px;">تصویر رسید واریز (JPG، PNG یا WEBP - حداکثر ۵ مگابایت)</label>
        <input id="receiptFile" type="file" accept="image/jpeg,image/png,image/webp" style="width:100%;margin-bottom:12px;">
        <button type="button" id="uploadReceiptButton" class="add-to-cart-btn" style="width:100%;">ارسال رسید پرداخت</button>
        <p id="receiptMessage" role="status" style="margin-top:10px;"></p>
    `;
    document.getElementById("copyCardButton").addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText("6219861318253647");
            document.getElementById("copyCardButton").textContent = "کپی شد ✓";
        } catch {
            alert("کپی خودکار ممکن نیست؛ شماره کارت را دستی انتخاب کنید.");
        }
    });
    document.getElementById("uploadReceiptButton").addEventListener("click", async () => {
        const fileInput = document.getElementById("receiptFile");
        const message = document.getElementById("receiptMessage");
        const button = document.getElementById("uploadReceiptButton");
        const file = fileInput.files[0];
        if (!file) { message.textContent = "لطفاً تصویر رسید را انتخاب کنید."; return; }
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) {
            message.textContent = "فرمت تصویر یا حجم فایل معتبر نیست."; return;
        }
        button.disabled = true;
        button.textContent = "در حال ارسال رسید...";
        message.textContent = "";
        try {
            // رسید را قبل از آپلود کوچک می‌کنیم تا روی اینترنت ضعیف و بدون VPN هم سریع‌تر ارسال شود.
            const bitmap = await createImageBitmap(file);
            const maxSide = 1600;
            const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(bitmap.width * scale));
            canvas.height = Math.max(1, Math.round(bitmap.height * scale));
            const context = canvas.getContext("2d");
            if (!context) throw new Error("آماده‌سازی تصویر ممکن نشد.");
            context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
            bitmap.close?.();
            const compressedBlob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.78));
            if (!compressedBlob) throw new Error("فشرده‌سازی تصویر ناموفق بود.");
            const receiptDataUrl = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(new Error("خواندن فایل ناموفق بود."));
                reader.readAsDataURL(compressedBlob);
            });

            // ارسال تکه‌ای برای جلوگیری از قطع اتصال هنگام آپلود یک درخواست حجیم
            const base64Data = receiptDataUrl.split(",")[1];
            const chunkSize = 180 * 1024;
            const totalChunks = Math.ceil(base64Data.length / chunkSize);
            const fileName = file.name.replace(/\.[^.]+$/, "") + ".jpg";

            const postJson = async (url, payload) => {
                let lastError;
                for (let attempt = 1; attempt <= 3; attempt++) {
                    try {
                        const response = await fetch(url, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(payload),
                            signal: AbortSignal.timeout(30000)
                        });
                        const responseText = await response.text();
                        let result;
                        try {
                            result = JSON.parse(responseText);
                        } catch {
                            throw new Error(`پاسخ سرور قابل‌خواندن نیست (HTTP ${response.status}).`);
                        }
                        if (!response.ok || !result.success) {
                            throw new Error(result.message || `ارسال ناموفق بود (HTTP ${response.status}).`);
                        }
                        return result;
                    } catch (error) {
                        lastError = error;
                        if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 700 * attempt));
                    }
                }
                throw lastError || new Error("ارتباط با سرور برقرار نشد.");
            };

            for (let index = 0; index < totalChunks; index++) {
                button.textContent = `ارسال رسید (${index + 1} از ${totalChunks})...`;
                const chunk = base64Data.slice(index * chunkSize, (index + 1) * chunkSize);
                await postJson(
                    `${API_BASE_URL}/api/orders/${encodeURIComponent(order.orderId)}/receipt/chunk`,
                    { chunkIndex: index, totalChunks, chunk, fileName }
                );
            }

            button.textContent = "در حال تکمیل و ارسال رسید...";
            const result = await postJson(
                `${API_BASE_URL}/api/orders/${encodeURIComponent(order.orderId)}/receipt/complete`,
                { totalChunks, fileName, mimeType: "image/jpeg" }
            );
            paymentStep.innerHTML = `
                <h2>رسید دریافت شد ✓</h2>
                <p>رسید پرداخت سفارش <strong>${escapeHTML(order.orderId)}</strong> ثبت شد.</p>
                <p>وضعیت پرداخت: <strong style="color:#39dfa0;">در انتظار بررسی مدیر</strong></p>
                <p>پس از بررسی و تأیید پرداخت، سفارش شما پردازش می‌شود.</p>
                <button type="button" id="finishOrderButton" class="add-to-cart-btn" style="width:100%;">متوجه شدم</button>
            `;
            document.getElementById("finishOrderButton").addEventListener("click", () => {
                cart = [];
                saveCart();
                renderCart();
                checkoutForm.reset();
                checkoutForm.style.display = "";
                paymentStep.remove();
                checkoutModal.style.display = "none";
            });
        } catch (error) {
            message.textContent = error.message || "ارسال رسید انجام نشد.";
            button.disabled = false;
            button.textContent = "ارسال مجدد رسید";
        }
    });
}

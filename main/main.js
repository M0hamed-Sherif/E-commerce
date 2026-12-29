const API_URL = "https://dummyjson.com/products?limit=24";
const PER_PAGE = 6;
const getId = (id) => document.getElementById(id);

let allProducts = [];
let filtered = [];
let cart = [];
let page = 1;

function openModal(id) {
    const p = allProducts.find((item) => item.id === id);
    getId("modal-img").src = p.thumbnail;
    getId("modal-category").textContent = p.category;
    getId("modal-gender").textContent = p.brand || "MEDO";
    getId("modal-title").textContent = p.title;
    getId("modal-price").textContent = `$${p.price.toFixed(2)}`;
    getId("modal-rating").textContent = `★ ${p.rating}`;
    getId("modal-description").textContent = p.description;
    getId("modal-add-to-cart").onclick = () => addToCart(p.id);
    getId("product-modal").classList.add("is-open");
}

function closeModal() {
    getId("product-modal").classList.remove("is-open");
}

function showView(mode) {
    getId("loading-state").classList.toggle("hidden", mode !== "loading");
    getId("error-state").classList.toggle("hidden", mode !== "error");
    getId("empty-state").classList.toggle("hidden", mode !== "empty");
    getId("product-grid").classList.toggle("hidden", mode !== "ready");
    getId("pagination").classList.toggle("hidden", mode !== "ready");
}

function showToast(text) {
    getId("toast").textContent = text;
    getId("toast").classList.add("is-visible");
    setTimeout(() => getId("toast").classList.remove("is-visible"), 2000);
}

async function loadProducts() {
    showView("loading");
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to load products");

        const data = await res.json();
        allProducts = data.products;
        fillCategorySelect(allProducts);
        applyFilters();
    } catch (err) {
        getId("error-message").textContent = err.message;
        showView("error");
    }
}

function fillCategorySelect(products) {
    const categories = [...new Set(products.map((p) => p.category))];
    let options = `<option value="all">All</option>`;

    categories.forEach((cat) => {
        options += `<option value="${cat}">${cat}</option>`;
    });

    getId("gender-filter").innerHTML = options;
}

function applyFilters() {
    const cat = getId("gender-filter").value;
    const min = Number(getId("min-price").value) || 0;
    const maxRaw = getId("max-price").value.trim();
    const max = maxRaw === "" ? Infinity : Number(maxRaw);
    const sort = getId("sort-select").value;

    filtered = allProducts.filter((p) => {
        const matchCat = cat === "all" || p.category === cat;
        const matchPrice = p.price >= min && p.price <= max;
        return matchCat && matchPrice;
    });

    sortProducts(sort);
    page = 1;
    renderProducts();
}

function sortProducts(sortType) {
    if (sortType === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sortType === "price-desc") filtered.sort((a, b) => b.price - a.price);
    if (sortType === "rating-desc") filtered.sort((a, b) => b.rating - a.rating);
    if (sortType === "rating-asc") filtered.sort((a, b) => a.rating - b.rating);
    if (sortType === "name-asc") filtered.sort((a, b) => a.title.localeCompare(b.title));
    if (sortType === "name-desc") filtered.sort((a, b) => b.title.localeCompare(a.title));
}

function resetFilters() {
    getId("gender-filter").value = "all";
    getId("min-price").value = "";
    getId("max-price").value = "";
    getId("sort-select").value = "default";
    applyFilters();
}

function renderProducts() {
    getId("results-count").textContent = `Showing ${filtered.length} products`;

    if (filtered.length === 0) {
        showView("empty");
        return;
    }

    const start = (page - 1) * PER_PAGE;
    const items = filtered.slice(start, start + PER_PAGE);

    getId("product-grid").innerHTML = items.map(createProductCard).join("");
    updatePagination();
    showView("ready");
}

function createProductCard(p) {
    return `
        <article class="product-card">
            <div class="product-card__media">
                <img class="product-card__img" src="${p.thumbnail}" alt="${p.title}">
                <span class="product-card__badge">${p.category}</span>
            </div>
            <div class="product-card__body">
                <div class="product-card__top">
                    <h3 class="product-card__title">${p.title}</h3>
                    <span class="product-card__rating">★ ${p.rating}</span>
                </div>
                <p class="product-card__price">$${p.price.toFixed(2)}</p>
                <div class="product-card__actions">
                    <button class="btn btn--secondary" onclick="openModal(${p.id})">View More</button>
                    <button class="btn btn--primary" onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            </div>
        </article>
    `;
}

function updatePagination() {
    const totalPages = Math.ceil(filtered.length / PER_PAGE) || 1;
    getId("page-indicator").textContent = `Page ${page} of ${totalPages}`;
    getId("prev-page-btn").disabled = page <= 1;
    getId("next-page-btn").disabled = page >= totalPages;
}

const toggleCart = (open) => {
    getId("cart-drawer").classList.toggle("is-open", open);
    getId("cart-backdrop").classList.toggle("is-open", open);
};

function addToCart(id) {
    const p = allProducts.find((i) => i.id === id);
    const item = cart.find((i) => i.id === id);
    item ? item.qty++ : cart.push({ id: p.id, title: p.title, price: p.price, qty: 1 });
    renderCart();
    showToast("Added to cart");
}

function changeQty(id, delta) {
    const item = cart.find((i) => i.id === id);
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
    renderCart();
}

function renderCart() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

    getId("cart-count").textContent = count;
    getId("cart-subtitle").textContent = `${count} items in your bag`;
    getId("cart-total").textContent = `$${total.toFixed(2)}`;
    getId("cart-empty").classList.toggle("hidden", cart.length > 0);

    getId("cart-items").innerHTML = cart.map((i) => `
        <li class="cart-item">
            <div class="cart-item__info">
                <h3 class="cart-item__title">${i.title}</h3>
                <p class="cart-item__price">$${i.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item__controls">
                <div class="qty-selector">
                    <button class="qty-btn" onclick="changeQty(${i.id}, -1)">-</button>
                    <span class="cart-item__qty">${i.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${i.id}, 1)">+</button>
                </div>
                <button class="cart-item__remove" onclick="cart = cart.filter(x => x.id !== ${i.id}); renderCart()">Remove</button>
            </div>
        </li>
    `).join("");
}

getId("gender-filter").onchange = applyFilters;
getId("sort-select").onchange = applyFilters;
getId("apply-filters-btn").onclick = applyFilters;
getId("reset-filters-btn").onclick = getId("empty-reset-btn").onclick = resetFilters;
getId("retry-btn").onclick = loadProducts;
getId("prev-page-btn").onclick = () => { page--; renderProducts(); };
getId("next-page-btn").onclick = () => { page++; renderProducts(); };
getId("close-modal-btn").onclick = closeModal;
getId("cart-toggle-btn").onclick = () => toggleCart(true);
getId("close-cart-btn").onclick = getId("cart-backdrop").onclick = () => toggleCart(false);
getId("clear-cart-btn").onclick = () => {
    cart = [];
    renderCart();
    showToast("Cart cleared");
};
getId("checkout-btn").onclick = () => {
    if (cart.length === 0) return;
    cart = [];
    renderCart();
    toggleCart(false);
    showToast("Order placed!");
};

renderCart();
loadProducts();
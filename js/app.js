// Main App Logic (Router & UI)
let hasInitialized = false;

// Views
function showHomeView() {
  homeView.classList.remove("hidden");
  profileView.classList.add("hidden");
  window.scrollTo(0, 0);
}

function showProfileView() {
  homeView.classList.add("hidden");
  profileView.classList.remove("hidden");
  renderRecommendations();
  syncUserUI();
  window.scrollTo(0, 0);
}

// Rendering
function renderProducts(filter = "all") {
  currentFilter = filter;

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    if (
      btn.textContent === filter ||
      (filter === "all" && btn.textContent === "All Styles") ||
      btn.textContent === filter.replace("-", " ")
    ) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  let filtered = products;

  if (filter === "all") {
    filtered = products;
  } else if (filter === "New") {
    filtered = products.filter((p) => p.tag === "New" || p.tag === "Trending");
    if (document.getElementById("shop")) showHomeView();
    if (document.getElementById("shop")) {
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    }
  } else if (filter === "Sale") {
    filtered = products.filter((p) => p.tag === "Sale");
    if (document.getElementById("shop")) showHomeView();
    if (document.getElementById("shop")) {
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    }
  } else {
    filtered = products.filter((p) => p.category === filter);
    if (document.getElementById("shop")) showHomeView();
    if (document.getElementById("shop")) {
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    }
  }

  if (productGrid) {
    if (filtered.length === 0) {
      productGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #888;">No items found in <span style="font-weight:700">${filter}</span> yet!</div>`;
    } else {
      productGrid.innerHTML = filtered
        .map((product) => createProductCardHTML(product))
        .join("");
    }
  }
}

function renderRecommendations() {
  if (!recommendationsGrid) return;

  const preferred = products.filter(
    (product) => product.category === styleProfile.fabric,
  );
  const recs = (preferred.length ? preferred : products).slice(0, 3);
  recommendationsGrid.innerHTML = recs
    .map((product) => createProductCardHTML(product))
    .join("");
}

function renderFeaturedProducts() {
  if (!featuredGrid) return;

  const featured = products.filter((product) =>
    ["Best Seller", "Premium", "Exclusive", "Luxe"].includes(product.tag),
  );

  featuredGrid.innerHTML = featured
    .slice(0, 4)
    .map((product) => createProductCardHTML(product))
    .join("");
}

function renderArrivalProducts() {
  if (!arrivalsGrid) return;

  const arrivals = products.filter((product) =>
    ["New", "Trending", "Summer", "Wedding"].includes(product.tag),
  );

  arrivalsGrid.innerHTML = arrivals
    .slice(0, 6)
    .map((product) => createProductCardHTML(product))
    .join("");
}

function renderAccessoryProducts() {
  if (!accessoryGrid) return;

  const accessories = products.filter((product) =>
    ["Shoes", "Bags"].includes(product.category),
  );

  accessoryGrid.innerHTML = accessories
    .slice(0, 6)
    .map((product) => createProductCardHTML(product))
    .join("");
}

function renderRecentlyViewed() {
  if (!recentlyViewedGrid) return;

  if (!recentlyViewed.length) {
    recentlyViewedGrid.innerHTML =
      '<div class="empty-state-card"><strong>No recently viewed pieces yet.</strong><p>Open any product to build a personal shortlist here.</p></div>';
    return;
  }

  recentlyViewedGrid.innerHTML = recentlyViewed
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean)
    .map((product) => createProductCardHTML(product))
    .join("");
}

function trackRecentlyViewed(productId) {
  recentlyViewed = [productId, ...recentlyViewed.filter((id) => id !== productId)]
    .slice(0, 6);
  saveState();
  renderRecentlyViewed();
}

function chooseOccasion(label, filter, fabric, palette, size) {
  selectStyleProfile(fabric, palette, size);
  filterProducts(filter);
  showToast(`${label} picks are ready below.`);
}

function selectStyleProfile(fabric, palette, size) {
  styleProfile = {
    fabric,
    palette,
    size,
  };

  saveState();
  syncUserUI();
  renderRecommendations();
  showToast(`${fabric} styles are now leading your recommendations.`);
}

function createProductCardHTML(product) {
  const isSaved = wishlist.some((item) => item.id === product.id);
  return `
    <div class="product-card" onclick="openProductDetail(${product.id})">
        <div class="card-image">
            <img src="${product.image}" alt="${product.name}">
            <div class="card-actions" onclick="event.stopPropagation()">
                <button class="action-btn wishlist ${isSaved ? "active" : ""}" onclick="toggleWishlistItem(${product.id}, this)">
                    <i class="${isSaved ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>
                <button class="action-btn" onclick="addToCart(${product.id}, this)">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
        </div>
        <div class="product-info">
            <div class="product-meta">
                <span class="tag">${product.tag}</span>
                <span class="price">$${product.price}</span>
            </div>
            <h3>${product.name}</h3>
        </div>
    </div>
    `;
}

function filterProducts(filter) {
  renderProducts(filter);
}

// Product Detail
function openProductDetail(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  currentDetailProduct = product;
  trackRecentlyViewed(id);

  document.getElementById("detail-image").src = product.image;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-price").textContent =
    `$${product.price.toFixed(2)}`;
  document.getElementById("detail-tag").textContent = product.category;
  document.getElementById("detail-desc").textContent =
    product.description || "Beautifully crafted.";

  const isSaved = wishlist.some((item) => item.id === product.id);
  const btn = document.getElementById("detail-wishlist-btn");
  btn.innerHTML = `<i class="${isSaved ? "fa-solid" : "fa-regular"} fa-heart"></i>`;
  if (isSaved) btn.classList.add("active");
  else btn.classList.remove("active");

  const thumbsContainer = document.querySelector(".thumbnail-strip");
  const thumbImages = [
    product.image,
    "assets/product-1.png",
    "assets/product-2.png",
    "assets/product-3.png",
  ];
  thumbsContainer.innerHTML = thumbImages
    .map(
      (src, i) => `
        <img src="${src}" class="thumb ${i === 0 ? "selected" : ""}" onclick="changeDetailImage(this.src, this)">
    `,
    )
    .join("");

  toggleProductModal();
}

function changeDetailImage(src, thumb) {
  document.getElementById("detail-image").src = src;
  document
    .querySelectorAll(".thumb")
    .forEach((t) => t.classList.remove("selected"));
  thumb.classList.add("selected");
}

function addToCartFromDetail() {
  if (currentDetailProduct) {
    addToCart(currentDetailProduct.id);
    closeAllModals();
  }
}

function toggleWishlistFromDetail() {
  if (currentDetailProduct) {
    toggleWishlistItem(currentDetailProduct.id);
    const isSaved = wishlist.some(
      (item) => item.id === currentDetailProduct.id,
    );
    const btn = document.getElementById("detail-wishlist-btn");
    btn.innerHTML = `<i class="${isSaved ? "fa-solid" : "fa-regular"} fa-heart"></i>`;
    if (isSaved) btn.classList.add("active");
    else btn.classList.remove("active");
  }
}

// Zoom
function handleZoom(e) {
  const container = e.currentTarget;
  const img = container.querySelector("img");
  const rect = container.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  img.style.transformOrigin = `${x}px ${y}px`;
  img.style.transform = "scale(2)";
}

function resetZoom(e) {
  const img = e.currentTarget.querySelector("img");
  img.style.transform = "scale(1)";
}

// Search
function handleSearch(event) {
  const query = event.target.value.toLowerCase();
  const results = products.filter(
    (product) =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query),
  );

  if (results.length === 0) {
    searchResultsContainer.innerHTML =
      '<p style="text-align:center; color:#999; margin-top:20px;">No matches found.</p>';
  } else {
    searchResultsContainer.innerHTML = results
      .map(
        (product) => `
            <div style="display:flex; gap:15px; margin-bottom:15px; align-items:center;">
                <img src="${product.image}" style="width:50px; height:50px; object-fit:cover; border-radius:10px;">
                <div style="flex:1;">
                    <h4 style="font-size:0.9rem; margin-bottom:2px;">${product.name}</h4>
                    <span style="font-weight:700;">$${product.price}</span>
                </div>
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeAllModals(); showToast('Added to basket!')" style="padding:5px 15px; font-size:0.8rem; border-radius:15px;">Add</button>
            </div>
        `,
      )
      .join("");
  }
}

// Init
function init() {
  if (hasInitialized) return;
  hasInitialized = true;

  loadState();
  syncUserUI();
  updateUI();
  renderFeaturedProducts();
  renderArrivalProducts();
  renderAccessoryProducts();
  renderRecentlyViewed();

  const path = window.location.pathname;
  if (path.includes("shoes.html")) {
    filterProducts("Shoes");
  } else if (path.includes("bags.html")) {
    filterProducts("Bags");
  } else {
    filterProducts("all");
  }
}

document.addEventListener("DOMContentLoaded", init);

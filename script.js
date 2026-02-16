// Product Data (Cute & Modern)
const products = [
  {
    id: 1,
    name: "Sunshine Ankara Mini",
    price: 85.0,
    image: "assets/product-1.png",
    category: "Ankara",
    tag: "Best Seller",
    description:
      "Radiate happiness in this vibrant yellow Ankara mini. Perfect for brunches and sunny days.",
  },
  {
    id: 2,
    name: "Emerald Twist Dress",
    price: 120.0,
    image: "assets/product-2.png",
    category: "Adire",
    tag: "New",
    description:
      "A deep green twist on the classic Adire fabric. Elegant, comfortable, and timeless.",
  },
  {
    id: 3,
    name: "Royal Blue Aso-Oke Set",
    price: 150.0,
    image: "assets/product-3.png",
    category: "Aso-Oke",
    tag: "Premium",
    description:
      "Feel like royalty in this hand-woven Aso-Oke two-piece set. Gold detailing adds a luxury touch.",
  },
  {
    id: 4,
    name: "Coral Fusion Gown",
    price: 110.0,
    image: "assets/product-1.png",
    category: "Afro-Fusion",
    tag: "Trending",
    description:
      "The perfect blend of Western silhouette and African print. This coral gown is a showstopper.",
  },
  {
    id: 5,
    name: "Peachy Keen Midi",
    price: 95.0,
    image: "assets/product-2.png",
    category: "Ankara",
    tag: "New", // Marked as New for testing
    description:
      "Soft peach tones meet bold patterns. A versatile midi dress for work or play.",
  },
  {
    id: 6,
    name: "Gold Dust Kaftan",
    price: 130.0,
    image: "assets/product-3.png",
    category: "Afro-Fusion",
    tag: "Sale", // Marked as Sale for testing
    description:
      "Flowy, free, and fabulous. This kaftan features gold shimmer threads throughout.",
  },
  {
    id: 7,
    name: "Sunset Orange Boubou",
    price: 145.0,
    image: "assets/product-1.png",
    category: "Afro-Fusion",
    tag: "New",
    description:
      "A majestic flowing Boubou in radiant sunset orange. Comfort meets high fashion.",
  },
  {
    id: 8,
    name: "Midnight Velvet Indigo",
    price: 160.0,
    image: "assets/product-2.png",
    category: "Adire",
    tag: "Exclusive",
    description:
      "Deep indigo Adire patterns on luxe velvet fabric. Perfect for evening galas.",
  },
  {
    id: 9,
    name: "Ruby Rose Ankara",
    price: 90.0,
    image: "assets/product-3.png",
    category: "Ankara",
    tag: "Best Seller",
    description:
      "Bold red and floral patterns make this Ankara pieces pop. A date night favorite.",
  },
  {
    id: 10,
    name: "Ivory & Gold Two-Piece",
    price: 180.0,
    image: "assets/product-1.png",
    category: "Aso-Oke",
    tag: "Luxe",
    description:
      "Minimalist ivory Aso-Oke with subtle gold striping. Understated elegance.",
  },
  {
    id: 11,
    name: "Savannah Green Wrap",
    price: 105.0,
    image: "assets/product-2.png",
    category: "Afro-Fusion",
    tag: "Sale",
    description:
      "An easy-breezy wrap dress in calming earth tones. Breathable and stylish.",
  },
  {
    id: 12,
    name: "Teal Waves Adire",
    price: 115.0,
    image: "assets/product-3.png",
    category: "Adire",
    tag: "Trending",
    description:
      "Hand-dyed Adire fabric featuring fluid wave patterns in cool teal shades.",
  },
  {
    id: 13,
    name: "Purple Reign Maxi",
    price: 135.0,
    image: "assets/product-1.png",
    category: "Ankara",
    tag: "New",
    description:
      "Floor-length royalty. This purple Ankara print commands attention.",
  },
  {
    id: 14,
    name: "Ebony & Ivory Kente",
    price: 200.0,
    image: "assets/product-2.png",
    category: "Kente", // Note: Adding Kente tag support implicitly via 'all' or need to ensure filters match
    tag: "Premium",
    description:
      "Authentic woven Kente cloth in a striking black and white monochrome pattern.",
  },
  {
    id: 15,
    name: "Zebra Print Fusion",
    price: 95.0,
    image: "assets/product-3.png",
    category: "Afro-Fusion",
    categoryId: "Afro-Fusion",
    tag: "Wild",
    description:
      "Contemporary zebra print with traditional African cuts. Wild and free.",
  },
  {
    id: 16,
    name: "Savannah Sunrise Maxi",
    price: 135.0,
    image: "assets/product-1.png",
    category: "Ankara",
    tag: "Summer",
    description:
      "Bright yellow and orange hues mimic the African sunrise in this stunning maxi.",
  },
  {
    id: 17,
    name: "Ocean breeze Adire",
    price: 125.0,
    image: "assets/product-2.png",
    category: "Adire",
    tag: "New",
    description:
      "Cool blue tones in a breezy silhouette, perfect for seaside escapes.",
  },
  {
    id: 18,
    name: "Royalty Gold Aso-Oke",
    price: 210.0,
    image: "assets/product-3.png",
    category: "Aso-Oke",
    tag: "Wedding",
    description:
      "Thick woven Aso-Oke with metallic gold threads for special occasions.",
  },
  {
    id: 19,
    name: "Urban Jungle Jumpsuit",
    price: 95.0,
    image: "assets/product-1.png",
    category: "Afro-Fusion",
    tag: "Trending",
    description: "Modern jumpsuit cut with bold green leaf patterns.",
  },
  {
    id: 20,
    name: "Crimson Kente Mini",
    price: 85.0,
    image: "assets/product-2.png",
    category: "Kente",
    tag: "Sale",
    description: "A playful mini dress featuring vibrant red Kente patterns.",
  },
  {
    id: 21,
    name: "Sahara Sand Kaftan",
    price: 140.0,
    image: "assets/product-3.png",
    category: "Afro-Fusion",
    tag: "Luxe",
    description:
      "Neutral beige tones with intricate embroidery at the neckline.",
  },
  {
    id: 22,
    name: "Electric Blue wrap",
    price: 100.0,
    image: "assets/product-1.png",
    category: "Ankara",
    tag: "Best Seller",
    description:
      "Shocking blue batik print in a universally flattering wrap style.",
  },
  {
    id: 23,
    name: "Festive Fuchsia Gown",
    price: 175.0,
    image: "assets/product-2.png",
    category: "Adire",
    tag: "Exclusive",
    description:
      "Deep pink tie-dye patterns on silk for an unforgettable entrance.",
  },
  {
    id: 24,
    name: "Monochrome Magic",
    price: 110.0,
    image: "assets/product-3.png",
    category: "Ankara",
    tag: "Classic",
    description: "Black and white geometrics for the modern minimalist.",
  },
  {
    id: 25,
    name: "Traditional Teal Set",
    price: 155.0,
    image: "assets/product-1.png",
    category: "Aso-Oke",
    tag: "Premium",
    description: "Two-piece skirt and blouse set in rich teal Aso-Oke.",
  },
  {
    id: 26,
    name: "Grapevine Midi",
    price: 98.0,
    image: "assets/product-2.png",
    category: "Ankara",
    tag: "Sale",
    description: "Purple and green vine patterns on a structured midi dress.",
  },
  {
    id: 27,
    name: "Golden Hour Boubou",
    price: 150.0,
    image: "assets/product-3.png",
    category: "Afro-Fusion",
    tag: "New",
    description:
      "Shimmering gold fabric cut in a traditional generous boubou style.",
  },
  {
    id: 28,
    name: "Coral Reef Kente",
    price: 190.0,
    image: "assets/product-1.png",
    category: "Kente",
    tag: "Limited",
    description: "Rare coral and turquoise Kente weave details.",
  },
  {
    id: 29,
    name: "Onyx Evening Gown",
    price: 220.0,
    image: "assets/product-2.png",
    category: "Adire",
    tag: "Gala",
    description: "Midnight black with faint silver tie-dye stars.",
  },
  {
    id: 30,
    name: "Rainbow Burst Mini",
    price: 80.0,
    image: "assets/product-3.png",
    category: "Ankara",
    tag: "Fun",
    description: "Every color of the rainbow in a fun, flirty mini cut.",
  },
  // Shoes
  {
    id: 31,
    name: "Golden Goddess Heels",
    price: 120.0,
    image: "assets/product-1.png",
    category: "Shoes",
    tag: "New",
    description: "Strappy gold stilettos that complement any evening gown.",
  },
  {
    id: 32,
    name: "Ankara Print Pumps",
    price: 95.0,
    image: "assets/product-2.png",
    category: "Shoes",
    tag: "Trending",
    description: "Classic pumps wrapped in vibrant Ankara fabric.",
  },
  {
    id: 33,
    name: "Royal Bead Sandals",
    price: 75.0,
    image: "assets/product-3.png",
    category: "Shoes",
    tag: "Summer",
    description: "Hand-beaded flat sandals, perfect for casual elegance.",
  },
  {
    id: 34,
    name: "Velvet Loafers",
    price: 110.0,
    image: "assets/product-1.png",
    category: "Shoes",
    tag: "Luxe",
    description: "Plush velvet loafers with gold embroidery details.",
  },
  {
    id: 35,
    name: "Ebony Block Heels",
    price: 105.0,
    image: "assets/product-2.png",
    category: "Shoes",
    tag: "Classic",
    description:
      "Sturdy and stylish block heels matching the Kente collection.",
  },
  // Bags
  {
    id: 36,
    name: "Kente Tote Bag",
    price: 150.0,
    image: "assets/product-3.png",
    category: "Bags",
    tag: "Best Seller",
    description: "Spacious tote made from authentic Kente cloth and leather.",
  },
  {
    id: 37,
    name: "Beaded Clutch",
    price: 85.0,
    image: "assets/product-1.png",
    category: "Bags",
    tag: "Gala",
    description: "Intricate beadwork makes this clutch a piece of art.",
  },
  {
    id: 38,
    name: "Sunset Crossbody",
    price: 90.0,
    image: "assets/product-2.png",
    category: "Bags",
    tag: "New",
    description: "Compact crossbody bag in warm orange and red tones.",
  },
  {
    id: 39,
    name: "Woven Market Bag",
    price: 60.0,
    image: "assets/product-3.png",
    category: "Bags",
    tag: "Eco",
    description: "Sustainable hand-woven bag, stylish enough for the city.",
  },
  {
    id: 40,
    name: "Luxury Leather Weekender",
    price: 250.0,
    image: "assets/product-1.png",
    category: "Bags",
    tag: "Premium",
    description: "High-end leather travel bag with African print lining.",
  },
];

// State
let cart = [];
let wishlist = [];
let isLoggedIn = false;
let currentDetailProduct = null;
let currentFilter = "all";

// DOM Elements
const homeView = document.getElementById("home-view");
const profileView = document.getElementById("profile-view");
const productGrid = document.getElementById("product-grid");
const recommendationsGrid = document.getElementById("recommendations-grid");
const productModal = document.getElementById("product-modal");
const cartModal = document.getElementById("cart-modal");
const wishlistModal = document.getElementById("wishlist-modal");
const accountModal = document.getElementById("account-modal");
const searchModal = document.getElementById("search-modal");
const overlay = document.getElementById("overlay");
const cartItemsContainer = document.getElementById("cart-items");
const wishlistItemsContainer = document.getElementById("wishlist-items");
const cartCountElement = document.getElementById("cart-count");
const wishlistCountElement = document.getElementById("wishlist-count");
const cartTotalElement = document.getElementById("cart-total");
const searchResultsContainer = document.getElementById("search-results");
const toastContainer = document.getElementById("toast-container");

// Initialization
document.addEventListener("DOMContentLoaded", () => {
  // Check local storage for auth in real app, here just mock
  renderProducts();
  updateUI();
});

// Navigation Logic
function handleUserIconClick() {
  if (isLoggedIn) {
    showProfileView();
  } else {
    toggleAccountModal();
  }
}

function showHomeView() {
  homeView.classList.remove("hidden");
  profileView.classList.add("hidden");
  window.scrollTo(0, 0);
  // Reset to showing all if returning home, or keep last state?
  // Let's keep it simple and stay on current filter unless explicity reset
}

function showProfileView() {
  homeView.classList.add("hidden");
  profileView.classList.remove("hidden");
  renderRecommendations();
  window.scrollTo(0, 0);
}

function handleLogout() {
  isLoggedIn = false;
  document
    .getElementById("user-icon")
    .classList.replace("fa-solid", "fa-regular");
  showHomeView();
  showToast("Logged out successfully.");
}

// Render Products
function renderProducts(filter = "all") {
  currentFilter = filter;

  // Update active visual for shop section filters
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    // If exact match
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
    showHomeView();
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  } else if (filter === "Sale") {
    filtered = products.filter((p) => p.tag === "Sale");
    showHomeView();
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  } else {
    filtered = products.filter((p) => p.category === filter);
    showHomeView();
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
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
  // Mock recommendations
  const recs = products.slice(0, 3);
  recommendationsGrid.innerHTML = recs
    .map((product) => createProductCardHTML(product))
    .join("");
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

// Product Detail Logic
function openProductDetail(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  currentDetailProduct = product;

  // Populate Modal
  document.getElementById("detail-image").src = product.image;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-price").textContent =
    `$${product.price.toFixed(2)}`;
  document.getElementById("detail-tag").textContent = product.category;
  document.getElementById("detail-desc").textContent =
    product.description || "Beautifully crafted.";

  // Update Wishlist Btn
  const isSaved = wishlist.some((item) => item.id === product.id);
  const btn = document.getElementById("detail-wishlist-btn");
  btn.innerHTML = `<i class="${isSaved ? "fa-solid" : "fa-regular"} fa-heart"></i>`;
  if (isSaved) btn.classList.add("active");
  else btn.classList.remove("active");

  // Thumbnails (Mock using same image + others for "angles")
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

// Zoom Logic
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

// Search Logic
function handleSearch(event) {
  const query = event.target.value.toLowerCase();
  const results = products.filter(
    (product) =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query),
  );

  if (results.length === 0) {
    searchResultsContainer.innerHTML =
      '<p style="text-align:center; color:#999; margin-top:20px;">No matches found 😢</p>';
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

// Initialize View
function init() {
  renderProducts(products); // Default render
  updateUI(); // Changed from updateCartCount() to updateUI() to ensure all counts are updated

  // Page Routing
  const path = window.location.pathname;
  if (path.includes("shoes.html")) {
    filterProducts("Shoes");
  } else if (path.includes("bags.html")) {
    filterProducts("Bags");
  } else {
    // Default to All or Dresses? Let's check if there's a specific requirement.
    // For now, index.html shows all (or we could filter out accessories if index is just dresses)
    // Let's leave it as showing everything or filtered by 'All' which shows everything.
    filterProducts("all");
  }
}

// Call init on load
window.addEventListener("DOMContentLoaded", init);

// Auth Logic
function toggleAuthMode() {
  document.getElementById("login-form").classList.toggle("hidden");
  document.getElementById("signup-form").classList.toggle("hidden");
}

function handleLogin(e) {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;
  const name = email.split("@")[0]; // Extract name from email for mock
  const formattedName = name.charAt(0).toUpperCase() + name.slice(1);

  setTimeout(() => {
    isLoggedIn = true;
    closeAllModals();
    showToast(`Welcome back, ${formattedName}! ☀️`);
    document
      .getElementById("user-icon")
      .classList.replace("fa-regular", "fa-solid");
    document.getElementById("profile-name").textContent =
      `Hello, ${formattedName}!`;
    showProfileView();
  }, 800);
}

function handleSignup(e) {
  e.preventDefault();
  const name = e.target.querySelector('input[type="text"]').value;

  setTimeout(() => {
    isLoggedIn = true;
    closeAllModals();
    showToast(`Account created! Welcome, ${name}! 🎉`);
    document
      .getElementById("user-icon")
      .classList.replace("fa-regular", "fa-solid");
    document.getElementById("profile-name").textContent = `Hello, ${name}!`;
    showProfileView();
  }, 800);
}

// Toast
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-check-circle" style="color:var(--color-secondary)"></i> ${message}`;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Cart Logic
function addToCart(productId, btnElement = null) {
  if (btnElement) {
    btnElement.classList.add("pop-anim");
    setTimeout(() => btnElement.classList.remove("pop-anim"), 400);
  }
  const product = products.find((p) => p.id === productId);
  const existing = cart.find((item) => item.id === productId);

  if (existing) existing.quantity++;
  else cart.push({ ...product, quantity: 1 });

  updateUI();
  showToast(`Added ${product.name} to bag!`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateUI();
}

// Wishlist Logic
function toggleWishlistItem(productId, btnElement = null) {
  if (btnElement) {
    btnElement.classList.add("pop-anim");
    setTimeout(() => btnElement.classList.remove("pop-anim"), 400);
  }

  const index = wishlist.findIndex((item) => item.id === productId);
  if (index === -1) {
    wishlist.push(products.find((p) => p.id === productId));
    showToast("Saved to your favorites!");
  } else {
    wishlist.splice(index, 1);
  }
  updateUI();
}

// UI Updates
function updateUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartCountElement)
    cartCountElement.textContent = totalQty > 0 ? totalQty : "";
  if (wishlistCountElement)
    wishlistCountElement.textContent =
      wishlist.length > 0 ? wishlist.length : "";

  if (cartItemsContainer) {
    cartItemsContainer.innerHTML = cart.length
      ? cart
          .map(
            (item) => `
            <div style="display:flex; gap:15px; margin-bottom:15px; align-items:center;">
                <img src="${item.image}" style="width:60px; height:60px; object-fit:cover; border-radius:10px;">
                <div style="flex:1;">
                    <h4 style="font-size:0.9rem; margin-bottom:2px;">${item.name}</h4>
                    <span style="color:#777; font-size:0.8rem;">$${item.price} x ${item.quantity}</span>
                </div>
                <button onclick="removeFromCart(${item.id})" style="border:none; background:#fff; color:#ff4444; cursor:pointer;"><i class="fa-solid fa-trash"></i></button>
            </div>
        `,
          )
          .join("")
      : '<div style="text-align:center; padding:20px; color:#aaa;"><p>Your basket is empty!</p></div>';
  }

  if (wishlistItemsContainer) {
    wishlistItemsContainer.innerHTML = wishlist.length
      ? wishlist
          .map(
            (item) => `
            <div style="display:flex; gap:15px; margin-bottom:15px; align-items:center;">
                <img src="${item.image}" style="width:50px; height:50px; object-fit:cover; border-radius:10px;">
                <div style="flex:1;">
                    <h4 style="font-size:0.9rem; margin-bottom:2px;">${item.name}</h4>
                    <span style="font-weight:700;">$${item.price}</span>
                </div>
                <button class="btn btn-primary" onclick="addToCart(${item.id})" style="padding:5px 15px; font-size:0.8rem; border-radius:15px;">Add</button>
            </div>
        `,
          )
          .join("")
      : '<div style="text-align:center; padding:20px; color:#aaa;"><p>No faves yet!</p></div>';
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (cartTotalElement) cartTotalElement.textContent = `$${total.toFixed(2)}`;
}

// Modal Toggles
function closeAllModals() {
  [
    cartModal,
    wishlistModal,
    accountModal,
    searchModal,
    productModal,
    overlay,
  ].forEach((el) => {
    if (el) el.classList.remove("active");
  });
}
function toggleCartModal() {
  const isActive = cartModal.classList.contains("active");
  closeAllModals();
  if (!isActive) {
    cartModal.classList.add("active");
    overlay.classList.add("active");
  }
}
function toggleWishlistModal() {
  const isActive = wishlistModal.classList.contains("active");
  closeAllModals();
  if (!isActive) {
    wishlistModal.classList.add("active");
    overlay.classList.add("active");
  }
}
function toggleAccountModal() {
  const isActive = accountModal.classList.contains("active");
  closeAllModals();
  if (!isActive) {
    accountModal.classList.add("active");
    overlay.classList.add("active");
  }
}
function toggleSearchModal() {
  const isActive = searchModal.classList.contains("active");
  closeAllModals();
  if (!isActive) {
    searchModal.classList.add("active");
    overlay.classList.add("active");
    setTimeout(() => document.getElementById("search-input").focus(), 100);
  }
}
function toggleProductModal() {
  productModal.classList.add("active");
  overlay.classList.add("active");
}

// Newsletter
function handleNewsletter(e) {
  e.preventDefault();
  const email = e.target.querySelector("input").value;
  showToast(`Welcome to the tribe, ${email}! 💌`);
  e.target.reset();
}

// Exports
window.handleUserIconClick = handleUserIconClick;
window.handleLogout = handleLogout;
window.showHomeView = showHomeView;
window.filterProducts = filterProducts;
window.openProductDetail = openProductDetail;
window.handleZoom = handleZoom;
window.resetZoom = resetZoom;
window.changeDetailImage = changeDetailImage;
window.addToCartFromDetail = addToCartFromDetail;
window.toggleWishlistFromDetail = toggleWishlistFromDetail;
window.toggleSearchModal = toggleSearchModal;
window.handleSearch = handleSearch;
window.toggleAuthMode = toggleAuthMode;
window.handleLogin = handleLogin;
window.handleSignup = handleSignup;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.toggleWishlistItem = toggleWishlistItem;
window.toggleCartModal = toggleCartModal;
window.toggleWishlistModal = toggleWishlistModal;
window.toggleAccountModal = toggleAccountModal;
window.closeAllModals = closeAllModals;

// FAQ Logic
function toggleFaq(button) {
  const item = button.parentElement;
  const answer = item.querySelector(".faq-answer");
  const isActive = item.classList.contains("active");

  // Close all other FAQs
  document.querySelectorAll(".faq-item").forEach((otherItem) => {
    if (otherItem !== item) {
      otherItem.classList.remove("active");
      otherItem.querySelector(".faq-answer").style.maxHeight = null;
    }
  });

  // Toggle current
  if (isActive) {
    item.classList.remove("active");
    answer.style.maxHeight = null;
  } else {
    item.classList.add("active");
    answer.style.maxHeight = answer.scrollHeight + "px";
  }
}
window.toggleFaq = toggleFaq;

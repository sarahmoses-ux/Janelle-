// Global State
let cart = [];
let wishlist = [];
let isLoggedIn = false;
let currentDetailProduct = null;
let currentFilter = "all";

// DOM Elements (Cached)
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

// Global State
let cart = [];
let wishlist = [];
let isLoggedIn = false;
let currentUser = null;
let registeredUsers = [];
let orders = [];
let recentlyViewed = [];
let currentDetailProduct = null;
let currentFilter = "all";
let styleProfile = {
  fabric: "Ankara",
  size: "US 8 (M)",
  palette: "Warm (Orange, Gold)",
};
const STORE_KEY = "luxeJanelleStore";
const SUPPORT_WHATSAPP_NUMBER = "2347045527997";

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
const assistantModal = document.getElementById("assistant-modal");
const supportModal = document.getElementById("support-modal");
const overlay = document.getElementById("overlay");
const cartItemsContainer = document.getElementById("cart-items");
const wishlistItemsContainer = document.getElementById("wishlist-items");
const cartCountElement = document.getElementById("cart-count");
const wishlistCountElement = document.getElementById("wishlist-count");
const cartTotalElement = document.getElementById("cart-total");
const searchResultsContainer = document.getElementById("search-results");
const toastContainer = document.getElementById("toast-container");
const profileNameElement = document.getElementById("profile-name");
const profileAvatarElement = document.querySelector(".profile-avatar");
const profileMemberSinceElement = document.getElementById("profile-member-since");
const orderHistoryContainer = document.getElementById("order-history-list");
const featuredGrid = document.getElementById("featured-grid");
const arrivalsGrid = document.getElementById("arrivals-grid");
const accessoryGrid = document.getElementById("accessory-grid");
const recentlyViewedGrid = document.getElementById("recently-viewed-grid");
const profileFabricElement = document.getElementById("profile-fabric");
const profileSizeElement = document.getElementById("profile-size");
const profilePaletteElement = document.getElementById("profile-palette");

function loadState() {
  try {
    const rawState = localStorage.getItem(STORE_KEY);
    if (!rawState) return;

    const savedState = JSON.parse(rawState);
    cart = Array.isArray(savedState.cart) ? savedState.cart : [];
    wishlist = Array.isArray(savedState.wishlist) ? savedState.wishlist : [];
    registeredUsers = Array.isArray(savedState.registeredUsers)
      ? savedState.registeredUsers
      : [];
    orders = Array.isArray(savedState.orders) ? savedState.orders : [];
    recentlyViewed = Array.isArray(savedState.recentlyViewed)
      ? savedState.recentlyViewed
      : [];
    currentUser = savedState.currentUser || null;
    styleProfile = savedState.styleProfile || styleProfile;
    isLoggedIn = Boolean(currentUser);
  } catch (error) {
    console.warn("Unable to restore storefront state.", error);
  }
}

function saveState() {
  try {
    localStorage.setItem(
      STORE_KEY,
      JSON.stringify({
        cart,
        wishlist,
        registeredUsers,
        orders,
        recentlyViewed,
        currentUser,
        styleProfile,
      }),
    );
  } catch (error) {
    console.warn("Unable to save storefront state.", error);
  }
}

// Utility Functions
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-check-circle" style="color:var(--color-secondary)"></i> ${message}`;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function handleNewsletter(e) {
  e.preventDefault();
  const email = e.target.querySelector("input").value;
  showToast(`Welcome to the tribe, ${email}! 💌`);
  e.target.reset();
}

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

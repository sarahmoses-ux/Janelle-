// Utility Functions
function showToast(message) {
  if (!toastContainer) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-check-circle" style="color:var(--color-secondary)"></i> ${message}`;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function handleNewsletter(e) {
  e.preventDefault();
  const email = e.target.querySelector("input").value;
  showToast(`Welcome to the tribe, ${email}!`);
  e.target.reset();
}

function closeAllModals() {
  [
    cartModal,
    wishlistModal,
    accountModal,
    searchModal,
    assistantModal,
    supportModal,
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

function toggleAIShoppingAssistant() {
  const isActive = assistantModal?.classList.contains("active");
  closeAllModals();
  if (!isActive && assistantModal) {
    assistantModal.classList.add("active");
    overlay.classList.add("active");
    setTimeout(() => document.getElementById("assistant-input")?.focus(), 100);
  }
}

function buildWhatsAppLink(message = "Hello, I need help with my order.") {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

function openWhatsAppChat(message = "Hello, I need help with my order.") {
  window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
}

function toggleSupportModal() {
  const isActive = supportModal?.classList.contains("active");
  closeAllModals();
  if (!isActive && supportModal) {
    supportModal.classList.add("active");
    overlay.classList.add("active");
  }
}

function handleSupportRequest(event) {
  event.preventDefault();
  const name = event.target.querySelector('input[type="text"]')?.value?.trim();
  const email = event.target.querySelector('input[type="email"]')?.value?.trim();
  const message = event.target.querySelector("textarea")?.value?.trim();

  if (!message) {
    showToast("Tell us what you need help with.");
    return;
  }

  const summary = `Support request from ${name || "customer"}${email ? ` (${email})` : ""}: ${message}`;
  showToast("Support request captured. Continue on WhatsApp for a faster reply.");
  openWhatsAppChat(summary);
  event.target.reset();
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

  document.querySelectorAll(".faq-item").forEach((otherItem) => {
    if (otherItem !== item) {
      otherItem.classList.remove("active");
      otherItem.querySelector(".faq-answer").style.maxHeight = null;
    }
  });

  if (isActive) {
    item.classList.remove("active");
    answer.style.maxHeight = null;
  } else {
    item.classList.add("active");
    answer.style.maxHeight = answer.scrollHeight + "px";
  }
}

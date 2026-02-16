// Cart & Wishlist Logic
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

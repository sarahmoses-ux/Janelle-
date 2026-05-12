// Authentication
function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function togglePasswordVisibility(button) {
  const wrapper = button.closest(".password-field");
  if (!wrapper) return;

  const input = wrapper.querySelector("input");
  const icon = button.querySelector("i");
  const isHidden = input.type === "password";

  input.type = isHidden ? "text" : "password";
  button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");

  if (icon) {
    icon.classList.toggle("fa-eye", !isHidden);
    icon.classList.toggle("fa-eye-slash", isHidden);
  }
}

function syncUserUI() {
  const userIcon = document.getElementById("user-icon");
  const displayName = currentUser?.name || "Sunshine";
  const firstLetter = displayName.charAt(0).toUpperCase() || "S";

  if (userIcon) {
    userIcon.classList.toggle("fa-solid", isLoggedIn);
    userIcon.classList.toggle("fa-regular", !isLoggedIn);
  }

  if (profileNameElement) {
    profileNameElement.textContent = `Hello, ${displayName}!`;
  }

  if (profileAvatarElement) {
    profileAvatarElement.textContent = firstLetter;
  }

  if (profileMemberSinceElement) {
    const memberYear = currentUser?.memberSince || new Date().getFullYear();
    profileMemberSinceElement.textContent = `Member since ${memberYear}`;
  }

  if (profileFabricElement) {
    profileFabricElement.textContent = styleProfile.fabric;
  }

  if (profileSizeElement) {
    profileSizeElement.textContent = styleProfile.size;
  }

  if (profilePaletteElement) {
    profilePaletteElement.textContent = styleProfile.palette;
  }
}

function completeAuth(name, email = "") {
  const existingAccount = registeredUsers.find(
    (user) => user.email === normalizeEmail(email),
  );

  currentUser = {
    name,
    email,
    memberSince:
      existingAccount?.memberSince ||
      currentUser?.memberSince ||
      new Date().getFullYear(),
  };
  isLoggedIn = true;
  saveState();
  syncUserUI();
  renderOrderHistory();
  closeAllModals();
  showProfileView();
}

function toggleAuthMode() {
  document.getElementById("login-form").classList.toggle("hidden");
  document.getElementById("signup-form").classList.toggle("hidden");
}

function handleLogin(e) {
  e.preventDefault();
  const email = normalizeEmail(
    e.target.querySelector('input[type="email"]').value,
  );
  const password = e.target.querySelector('input[type="password"]').value;
  const account = registeredUsers.find(
    (user) => user.email === email && user.password === password,
  );

  if (!account) {
    showToast("No account matches that email and password.");
    return;
  }

  setTimeout(() => {
    completeAuth(account.name, account.email);
    showToast(`Welcome back, ${account.name}!`);
  }, 800);
}

function handleSignup(e) {
  e.preventDefault();
  const name = e.target.querySelector('input[type="text"]').value.trim();
  const email = normalizeEmail(
    e.target.querySelector('input[type="email"]').value,
  );
  const passwordFields = e.target.querySelectorAll('input[type="password"]');
  const password = passwordFields[0].value;
  const confirmPassword = passwordFields[1].value;

  if (password !== confirmPassword) {
    showToast("Passwords do not match.");
    return;
  }

  if (registeredUsers.some((user) => user.email === email)) {
    showToast("An account with that email already exists.");
    return;
  }

  setTimeout(() => {
    registeredUsers.push({
      name,
      email,
      password,
      memberSince: new Date().getFullYear(),
    });
    saveState();
    completeAuth(name, email);
    showToast(`Account created. Welcome, ${name}!`);
  }, 800);
}

function handleLogout() {
  isLoggedIn = false;
  currentUser = null;
  saveState();
  syncUserUI();
  showHomeView();
  showToast("Logged out successfully.");
}

function handleUserIconClick() {
  if (isLoggedIn) {
    showProfileView();
  } else {
    toggleAccountModal();
  }
}

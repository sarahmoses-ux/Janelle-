// Authentication
function toggleAuthMode() {
  document.getElementById("login-form").classList.toggle("hidden");
  document.getElementById("signup-form").classList.toggle("hidden");
}

function handleLogin(e) {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;
  const name = email.split("@")[0];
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

function handleLogout() {
  isLoggedIn = false;
  document
    .getElementById("user-icon")
    .classList.replace("fa-solid", "fa-regular");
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

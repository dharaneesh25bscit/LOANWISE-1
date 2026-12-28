const USERS_KEY = "loanwise_users";
const SESSION_KEY = "loanwise_session";

function showAlert(message, isSuccess = false) {
  const alertEl = document.getElementById("authAlert");
  if (!alertEl) return;
  alertEl.textContent = message;
  alertEl.classList.remove("hidden", "ds-alert-danger", "ds-alert-success");
  alertEl.classList.add(isSuccess ? "ds-alert-success" : "ds-alert-danger");
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

// Registration handler
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
      showAlert("Passwords do not match.");
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      showAlert("An account with this email already exists.");
      return;
    }

    users.push({ fullName, email, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, JSON.stringify({ fullName, email }));

    showAlert("Account created! Redirecting to dashboard...", true);
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 600);
  });
}

// Login handler
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      showAlert("Invalid email or password. Please try again or register.");
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({ fullName: user.fullName, email: user.email }));
    window.location.href = "dashboard.html";
  });
}

// Logout handler
if (document.body.dataset.page === "logout") {
  localStorage.removeItem(SESSION_KEY);
}

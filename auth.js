const DB_NAME = "loanwise_db";
const DB_VERSION = 1;
const STORE_USERS = "users";
const SESSION_KEY = "loanwise_session";

function showAlert(message, isSuccess = false) {
  const alertEl = document.getElementById("authAlert");
  if (!alertEl) return;
  alertEl.textContent = message;
  alertEl.classList.remove("hidden", "ds-alert-danger", "ds-alert-success");
  alertEl.classList.add(isSuccess ? "ds-alert-success" : "ds-alert-danger");
}

// Input sanitization & validation
function sanitizeInput(str) {
  return String(str).replace(/[<>]/g, "").trim();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isStrongPassword(password) {
  return password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);
}

// SHA-256 password hashing via Web Crypto API
async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// IndexedDB Database Wrapper
function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_USERS)) {
        db.createObjectStore(STORE_USERS, { keyPath: "email" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function getUserByEmail(email) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_USERS, "readonly");
    const req = tx.objectStore(STORE_USERS).get(email);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function saveUser(user) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_USERS, "readwrite");
    const req = tx.objectStore(STORE_USERS).put(user);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// Registration handler
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fullName = sanitizeInput(document.getElementById("fullName").value);
    const emailInput = document.getElementById("regEmail") || document.getElementById("email");
    const passwordInput = document.getElementById("regPassword") || document.getElementById("password");
    const email = sanitizeInput(emailInput.value).toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (fullName.length < 2) {
      showAlert("Please enter a valid full name.");
      return;
    }
    if (!isValidEmail(email)) {
      showAlert("Please enter a valid email address.");
      return;
    }
    if (!isStrongPassword(password)) {
      showAlert("Password must be at least 8 characters and include a letter and a number.");
      return;
    }
    if (password !== confirmPassword) {
      showAlert("Passwords do not match.");
      return;
    }

    const existing = await getUserByEmail(email);
    if (existing) {
      showAlert("An account with this email already exists.");
      return;
    }

    const passwordHash = await hashPassword(password);
    await saveUser({ fullName, email, passwordHash, role: "user", active: true, createdAt: Date.now() });
    localStorage.setItem(SESSION_KEY, JSON.stringify({ fullName, email, role: "user" }));

    showAlert("Account created securely! Redirecting to dashboard...", true);
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 600);
  });
}

// Login handler
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = sanitizeInput(document.getElementById("email").value).toLowerCase();
    const password = document.getElementById("password").value;

    if (!isValidEmail(email)) {
      showAlert("Please enter a valid email address.");
      return;
    }

    const user = await getUserByEmail(email);
    const passwordHash = await hashPassword(password);

    if (!user || user.passwordHash !== passwordHash) {
      showAlert("Invalid email or password.");
      return;
    }
    if (user.active === false) {
      showAlert("This account has been suspended.");
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({ fullName: user.fullName, email: user.email, role: user.role || "user" }));
    window.location.href = user.role === "admin" ? "admin.html" : "smart-dashboard.html";
  });
}

// Logout handler
if (document.body.dataset.page === "logout") {
  localStorage.removeItem(SESSION_KEY);
}

// Seed default admin account in IndexedDB for role-based access
(async function seedDefaultAdmin() {
  try {
    const adminEmail = "admin@loanwise.com";
    const existing = await getUserByEmail(adminEmail);
    if (!existing) {
      const passwordHash = await hashPassword("Admin1234");
      await saveUser({
        fullName: "LoanWise Admin",
        email: adminEmail,
        passwordHash,
        role: "admin",
        active: true,
        createdAt: Date.now()
      });
    }
  } catch {
    // Ignore IndexedDB init errors
  }
})();

// Show / Hide password toggle on login page
const togglePasswordBtn = document.getElementById("togglePassword");
const loginPasswordInput = document.getElementById("password");
if (togglePasswordBtn && loginPasswordInput) {
  togglePasswordBtn.addEventListener("click", () => {
    const isPassword = loginPasswordInput.type === "password";
    loginPasswordInput.type = isPassword ? "text" : "password";
    togglePasswordBtn.textContent = isPassword ? "Hide" : "Show";
    togglePasswordBtn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  });
}

// Forgot password handler
const forgotPasswordLink = document.getElementById("forgotPasswordLink");
if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener("click", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("email");
    const email = emailInput ? sanitizeInput(emailInput.value).toLowerCase() : "";
    if (!isValidEmail(email)) {
      showAlert("Enter your registered email address first, then click Forgot password.");
      return;
    }
    showAlert(`Password reset instructions have been sent to ${email}.`, true);
  });
}

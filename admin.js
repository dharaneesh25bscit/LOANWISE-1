// Role-Based Admin Access Guard
(function enforceAdminRole() {
  let session = null;
  try {
    session = JSON.parse(localStorage.getItem("loanwise_session") || "null");
  } catch {
    session = null;
  }

  if (!session || session.role !== "admin") {
    const mainEl = document.querySelector(".content");
    if (mainEl) {
      mainEl.innerHTML = `
        <section class="panel" style="max-width: 560px; margin: 24px auto; text-align: center;">
          <span class="ds-badge ds-badge-danger" style="margin-bottom: 12px;">Access Restricted</span>
          <h2 style="margin-bottom: 8px;">Admin Role Required</h2>
          <p style="color: var(--text-muted); margin-bottom: 20px;">
            You must be signed in with an <strong>admin</strong> account to access the Admin Dashboard.
          </p>
          <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
            <a href="login.html" class="btn btn-primary">Sign In as Admin</a>
            <a href="smart-dashboard.html" class="btn btn-outline">Go to User Dashboard</a>
          </div>
        </section>
      `;
    }
  }
})();

const sidebar = document.getElementById("sidebar");
document.getElementById("menuBtn").addEventListener("click", () => sidebar.classList.add("open"));
document.getElementById("sidebarClose").addEventListener("click", () => sidebar.classList.remove("open"));

// Content Management (Add, Edit, Delete, Publish/Unpublish, persisted in localStorage)
const CONTENT_KEY = "loanwise_admin_content";
const defaultContentItems = [
  { title: "Spotting Upfront Fee Traps", category: "Fees", published: true },
  { title: "Verifying Lender Licenses", category: "Verification", published: true },
  { title: "Safe Loan App Permissions", category: "Apps", published: true }
];

let contentItems = [];
try {
  const saved = JSON.parse(localStorage.getItem(CONTENT_KEY) || "null");
  contentItems = Array.isArray(saved) && saved.length ? saved : defaultContentItems;
} catch {
  contentItems = defaultContentItems;
}

const contentTableBody = document.getElementById("contentTableBody");
const contentForm = document.getElementById("contentForm");
const contentEditIndex = document.getElementById("contentEditIndex");
const contentTitleInput = document.getElementById("contentTitle");
const contentCategoryInput = document.getElementById("contentCategory");
const contentSubmitBtn = document.getElementById("contentSubmitBtn");
const contentCancelBtn = document.getElementById("contentCancelBtn");

function saveContentItems() {
  localStorage.setItem(CONTENT_KEY, JSON.stringify(contentItems));
}

function resetContentForm() {
  contentEditIndex.value = "-1";
  contentForm.reset();
  contentSubmitBtn.textContent = "Add Module";
  contentCancelBtn.classList.add("hidden");
}

function renderContentTable() {
  contentTableBody.innerHTML = "";
  contentItems.forEach((item, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${item.title}</strong></td>
      <td>${item.category}</td>
      <td><span class="ds-badge ${item.published ? "ds-badge-success" : "ds-badge-warning"}">${item.published ? "Published" : "Draft"}</span></td>
      <td style="display: flex; gap: 6px; flex-wrap: wrap;">
        <button type="button" class="btn btn-outline" data-edit-content="${idx}">Edit</button>
        <button type="button" class="btn btn-outline" data-toggle-content="${idx}">${item.published ? "Unpublish" : "Publish"}</button>
        <button type="button" class="btn btn-outline" data-del-content="${idx}" style="color: var(--danger);">Delete</button>
      </td>
    `;
    contentTableBody.appendChild(tr);
  });

  contentTableBody.querySelectorAll("[data-edit-content]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.editContent);
      contentEditIndex.value = String(i);
      contentTitleInput.value = contentItems[i].title;
      contentCategoryInput.value = contentItems[i].category;
      contentSubmitBtn.textContent = "Save Changes";
      contentCancelBtn.classList.remove("hidden");
      contentTitleInput.focus();
    });
  });

  contentTableBody.querySelectorAll("[data-toggle-content]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.toggleContent);
      contentItems[i].published = !contentItems[i].published;
      saveContentItems();
      renderContentTable();
    });
  });

  contentTableBody.querySelectorAll("[data-del-content]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.delContent);
      contentItems.splice(i, 1);
      saveContentItems();
      resetContentForm();
      renderContentTable();
    });
  });
}

contentCancelBtn.addEventListener("click", resetContentForm);

contentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = contentTitleInput.value.trim();
  const category = contentCategoryInput.value.trim();
  if (!title || !category) return;

  const editIdx = Number(contentEditIndex.value);
  if (editIdx >= 0 && contentItems[editIdx]) {
    contentItems[editIdx].title = title;
    contentItems[editIdx].category = category;
  } else {
    contentItems.push({ title, category, published: true });
  }

  saveContentItems();
  resetContentForm();
  renderContentTable();
});

renderContentTable();

// Quiz Management
const adminQuizQuestions = [
  "A lender asks for a $120 'release fee' to a personal wallet first. What should you do?",
  "Which app permission is a major red flag for a loan app?",
  "You receive an SMS promising '100% guaranteed approval in 5 minutes.' What is safest?",
  "Before signing any loan agreement, what should you always check?"
];

const quizTableBody = document.getElementById("quizTableBody");
const quizMgmtForm = document.getElementById("quizMgmtForm");

function renderQuizTable() {
  quizTableBody.innerHTML = "";
  adminQuizQuestions.forEach((q, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${idx + 1}</strong></td>
      <td>${q}</td>
      <td><button type="button" class="btn btn-outline" data-del-quiz="${idx}">Remove</button></td>
    `;
    quizTableBody.appendChild(tr);
  });

  quizTableBody.querySelectorAll("[data-del-quiz]").forEach((btn) => {
    btn.addEventListener("click", () => {
      adminQuizQuestions.splice(Number(btn.dataset.delQuiz), 1);
      renderQuizTable();
    });
  });
}

quizMgmtForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("newQuizQuestion").value.trim();
  if (!q) return;
  adminQuizQuestions.push(q);
  quizMgmtForm.reset();
  renderQuizTable();
});

renderQuizTable();

// User Management (loads registered users from localStorage + defaults)
function loadAdminUsers() {
  let stored = [];
  try {
    stored = JSON.parse(localStorage.getItem("loanwise_users") || "[]");
  } catch {
    stored = [];
  }
  const defaults = [
    { fullName: "Priya Rao", email: "priya@example.com", active: true },
    { fullName: "David Miller", email: "david@example.com", active: true }
  ];
  const merged = stored.map((u) => ({ fullName: u.fullName, email: u.email, active: u.active !== false }));
  return merged.length ? merged : defaults;
}

const adminUsers = loadAdminUsers();
const userTableBody = document.getElementById("userTableBody");

function renderUserTable() {
  userTableBody.innerHTML = "";
  adminUsers.forEach((u, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${u.fullName}</strong></td>
      <td>${u.email}</td>
      <td><span class="ds-badge ${u.active ? "ds-badge-success" : "ds-badge-danger"}">${u.active ? "Active" : "Suspended"}</span></td>
      <td><button type="button" class="btn btn-outline" data-toggle-user="${idx}">${u.active ? "Suspend" : "Activate"}</button></td>
    `;
    userTableBody.appendChild(tr);
  });

  userTableBody.querySelectorAll("[data-toggle-user]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.toggleUser);
      adminUsers[i].active = !adminUsers[i].active;
      renderUserTable();
    });
  });
}

renderUserTable();

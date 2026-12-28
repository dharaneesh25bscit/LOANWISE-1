const sidebar = document.getElementById("sidebar");
document.getElementById("menuBtn").addEventListener("click", () => sidebar.classList.add("open"));
document.getElementById("sidebarClose").addEventListener("click", () => sidebar.classList.remove("open"));

// Content Management
const contentItems = [
  { title: "Spotting Upfront Fee Traps", category: "Fees", published: true },
  { title: "Verifying Lender Licenses", category: "Verification", published: true },
  { title: "Safe Loan App Permissions", category: "Apps", published: true }
];

const contentTableBody = document.getElementById("contentTableBody");
const contentForm = document.getElementById("contentForm");

function renderContentTable() {
  contentTableBody.innerHTML = "";
  contentItems.forEach((item, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${item.title}</strong></td>
      <td>${item.category}</td>
      <td><span class="ds-badge ${item.published ? "ds-badge-success" : "ds-badge-warning"}">${item.published ? "Published" : "Draft"}</span></td>
      <td><button type="button" class="btn btn-outline" data-toggle-content="${idx}">${item.published ? "Unpublish" : "Publish"}</button></td>
    `;
    contentTableBody.appendChild(tr);
  });

  contentTableBody.querySelectorAll("[data-toggle-content]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.toggleContent);
      contentItems[i].published = !contentItems[i].published;
      renderContentTable();
    });
  });
}

contentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("contentTitle").value.trim();
  const category = document.getElementById("contentCategory").value.trim();
  if (!title || !category) return;
  contentItems.push({ title, category, published: true });
  contentForm.reset();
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

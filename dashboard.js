// Mobile sidebar toggle
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const sidebarClose = document.getElementById("sidebarClose");

menuBtn.addEventListener("click", () => {
  sidebar.classList.add("open");
});

sidebarClose.addEventListener("click", () => {
  sidebar.classList.remove("open");
});

document.querySelectorAll(".sidebar-nav .nav-item").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".sidebar-nav .nav-item").forEach((el) => el.classList.remove("active"));
    link.classList.add("active");
    sidebar.classList.remove("open");
  });
});

// Interactive Loan Scam Risk Checker
const checkboxes = Array.from(document.querySelectorAll("#riskChecklist input[type='checkbox']"));
const resetBtn = document.getElementById("resetChecker");
const meterRing = document.getElementById("meterRing");
const riskScoreEl = document.getElementById("riskScore");
const riskLevelEl = document.getElementById("riskLevel");
const riskAdviceEl = document.getElementById("riskAdvice");
const selectedCountEl = document.getElementById("selectedCount");

function updateRiskMeter() {
  let score = 0;
  let count = 0;

  checkboxes.forEach((box) => {
    if (box.checked) {
      score += Number(box.dataset.weight || 0);
      count += 1;
    }
  });

  score = Math.min(100, score);

  let level = "Low Risk";
  let color = "#059669";
  let advice = "No warning signs selected yet. Always verify the lender's official registration before sharing personal documents.";

  if (score >= 70) {
    level = "Critical Risk";
    color = "#dc2626";
    advice = "Strong indicators of a fake loan scam. Stop all communication, do not pay any fees, and report the offer immediately.";
  } else if (score >= 40) {
    level = "High Risk";
    color = "#d97706";
    advice = "Multiple red flags detected. Pause the process and independently verify the lender's license, domain, and physical address.";
  } else if (score >= 15) {
    level = "Moderate Risk";
    color = "#0284c7";
    advice = "Proceed with caution. Ask for a written loan agreement and double-check that the offer comes from a verified source.";
  }

  meterRing.style.setProperty("--pct", String(score));
  meterRing.style.setProperty("--ring-color", color);
  riskScoreEl.textContent = `${score}%`;
  riskLevelEl.textContent = level;
  riskLevelEl.style.color = color;
  riskAdviceEl.textContent = advice;
  selectedCountEl.textContent = String(count);
}

checkboxes.forEach((box) => box.addEventListener("change", updateRiskMeter));

resetBtn.addEventListener("click", () => {
  checkboxes.forEach((box) => {
    box.checked = false;
  });
  updateRiskMeter();
});

updateRiskMeter();

// Filterable Safety Tips
const filterButtons = document.querySelectorAll("#tipFilters .pill");
const tipCards = document.querySelectorAll("#tipsGrid .tip-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    tipCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Learning Progress Tracker (persisted in localStorage)
const LEARNING_KEY = "loanwise_learning_progress";
const moduleCheckboxes = Array.from(document.querySelectorAll("#learningModules input[type='checkbox']"));
const learningBadge = document.getElementById("learningBadge");
const learningProgressFill = document.getElementById("learningProgressFill");

function loadLearningProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) || "{}");
    moduleCheckboxes.forEach((box) => {
      box.checked = Boolean(saved[box.dataset.module]);
    });
  } catch {
    // Ignore storage errors
  }
}

function updateLearningProgress() {
  const total = moduleCheckboxes.length;
  const completed = moduleCheckboxes.filter((box) => box.checked).length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  if (learningBadge) {
    learningBadge.textContent = `${completed} / ${total} Completed (${pct}%)`;
  }
  if (learningProgressFill) {
    learningProgressFill.style.width = `${pct}%`;
  }

  const state = {};
  moduleCheckboxes.forEach((box) => {
    state[box.dataset.module] = box.checked;
  });
  localStorage.setItem(LEARNING_KEY, JSON.stringify(state));
}

if (moduleCheckboxes.length) {
  loadLearningProgress();
  updateLearningProgress();
  moduleCheckboxes.forEach((box) => box.addEventListener("change", updateLearningProgress));
}

const sidebar = document.getElementById("sidebar");
document.getElementById("menuBtn").addEventListener("click", () => sidebar.classList.add("open"));
document.getElementById("sidebarClose").addEventListener("click", () => sidebar.classList.remove("open"));

// Learning Progress Sync
const LEARNING_KEY = "loanwise_learning_progress";
const moduleBoxes = Array.from(document.querySelectorAll("#smartModules input[type='checkbox']"));
const kpiProgress = document.getElementById("kpiProgress");
const kpiProgressNote = document.getElementById("kpiProgressNote");
const smartProgressBadge = document.getElementById("smartProgressBadge");
const smartProgressFill = document.getElementById("smartProgressFill");

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) || "{}");
    moduleBoxes.forEach((b) => {
      b.checked = Boolean(saved[b.dataset.module]);
    });
  } catch {
    // Ignore storage errors
  }
}

function updateProgress() {
  const total = moduleBoxes.length;
  const done = moduleBoxes.filter((b) => b.checked).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  kpiProgress.textContent = `${pct}%`;
  kpiProgressNote.textContent = `${done} of ${total} completed`;
  smartProgressBadge.textContent = `${done} / ${total} Completed (${pct}%)`;
  smartProgressFill.style.width = `${pct}%`;

  const state = {};
  moduleBoxes.forEach((b) => {
    state[b.dataset.module] = b.checked;
  });
  localStorage.setItem(LEARNING_KEY, JSON.stringify(state));

  const trackerLessons = document.getElementById("trackerLessons");
  if (trackerLessons) trackerLessons.textContent = `${done} / ${total} (${pct}%)`;
  updateOverallReadiness(pct);
}

function getSavedQuizPct() {
  try {
    const savedScore = JSON.parse(localStorage.getItem("loanwise_quiz_score") || "null");
    if (savedScore && typeof savedScore.score === "number") {
      const total = savedScore.total || 4;
      return Math.round((savedScore.score / total) * 100);
    }
  } catch {
    // Ignore storage errors
  }
  return 0;
}

function updateOverallReadiness(lessonPct) {
  const quizPct = getSavedQuizPct();
  const overall = Math.round((lessonPct + quizPct) / 2);
  const fill = document.getElementById("overallReadinessFill");
  const text = document.getElementById("overallReadinessText");
  if (fill) fill.style.width = `${overall}%`;
  if (text) text.textContent = `Overall Awareness Readiness: ${overall}% (Lessons: ${lessonPct}% • Quiz: ${quizPct}%)`;
}

loadProgress();
updateProgress();
moduleBoxes.forEach((b) => b.addEventListener("change", updateProgress));

// Quiz Score Sync
try {
  const savedScore = JSON.parse(localStorage.getItem("loanwise_quiz_score") || "null");
  if (savedScore && typeof savedScore.score === "number") {
    const total = savedScore.total || 4;
    const pct = Math.round((savedScore.score / total) * 100);
    document.getElementById("kpiQuizScore").textContent = `${savedScore.score} / ${total}`;
    document.getElementById("kpiQuizNote").textContent = `${pct}% accuracy`;
    document.getElementById("smartLatestScore").textContent = `${savedScore.score} / ${total} (${pct}%)`;
    document.getElementById("smartQuizStatus").textContent =
      pct >= 75 ? "Great job! You have strong scam-detection awareness." : "Keep practicing to improve your scam-spotting score.";
  }
} catch {
  // Ignore storage errors
}

// Safety Tips Filter
const filterBtns = document.querySelectorAll("#smartTipFilters .pill");
const tipCards = document.querySelectorAll("#smartTipsGrid .tip-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    tipCards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// Interactive Fake Loan Detection Guide
document.querySelectorAll("[data-reveal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.reveal);
    if (!target) return;
    const isHidden = target.classList.toggle("hidden");
    btn.textContent = isHidden ? "Spot Red Flags" : "Hide Red Flags";
  });
});

// Pre-Loan Safety Checklist
const preLoanBoxes = Array.from(document.querySelectorAll("#preLoanChecklist input[type='checkbox']"));
const checklistBadge = document.getElementById("checklistBadge");

function updatePreLoanChecklist() {
  if (!checklistBadge) return;
  const total = preLoanBoxes.length;
  const checked = preLoanBoxes.filter((b) => b.checked).length;
  checklistBadge.textContent = checked === total ? `${checked} / ${total} — Ready Safely!` : `${checked} / ${total} Checked`;
}

preLoanBoxes.forEach((box) => box.addEventListener("change", updatePreLoanChecklist));
updatePreLoanChecklist();

// Reset Progress Tracking System
const resetAllProgressBtn = document.getElementById("resetAllProgressBtn");
if (resetAllProgressBtn) {
  resetAllProgressBtn.addEventListener("click", () => {
    moduleBoxes.forEach((b) => {
      b.checked = false;
    });
    localStorage.removeItem("loanwise_quiz_score");
    document.getElementById("kpiQuizScore").textContent = "0 / 4";
    document.getElementById("kpiQuizNote").textContent = "Not attempted yet";
    document.getElementById("smartLatestScore").textContent = "0 / 4 (0%)";
    document.getElementById("smartQuizStatus").textContent = "Take the 4-question awareness quiz to test your scam-spotting skills.";
    updateProgress();
  });
}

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

// Searchable Awareness Learning Library
const filterButtons = document.querySelectorAll("#tipFilters .pill");
const tipCards = document.querySelectorAll("#tipsGrid .tip-card");
const librarySearch = document.getElementById("librarySearch");
const libraryEmpty = document.getElementById("libraryEmpty");
let activeFilter = "all";

function filterLibrary() {
  const query = (librarySearch ? librarySearch.value : "").trim().toLowerCase();
  let visibleCount = 0;

  tipCards.forEach((card) => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesQuery = !query || card.textContent.toLowerCase().includes(query);
    const show = matchesCategory && matchesQuery;
    card.classList.toggle("hidden", !show);
    if (show) visibleCount += 1;
  });

  if (libraryEmpty) {
    libraryEmpty.classList.toggle("hidden", visibleCount > 0);
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filterLibrary();
  });
});

if (librarySearch) {
  librarySearch.addEventListener("input", filterLibrary);
}

// Learning Progress Tracker (persisted in localStorage)
const LEARNING_KEY = "loanwise_learning_progress";
const moduleCheckboxes = Array.from(document.querySelectorAll("#learningModules input[type='checkbox']"));
const learningBadge = document.getElementById("learningBadge");
const learningProgressFill = document.getElementById("learningProgressFill");
const learningStatus = document.getElementById("learningStatus");
const resetLearningBtn = document.getElementById("resetLearningBtn");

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
  if (learningStatus) {
    if (pct === 100) {
      learningStatus.textContent = "All modules completed! You're ready to spot and avoid fake loan scams.";
    } else if (pct >= 50) {
      learningStatus.textContent = "Great progress—keep going to finish the remaining awareness modules.";
    } else {
      learningStatus.textContent = "Complete each awareness module to master spotting fake loan scams.";
    }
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

if (resetLearningBtn) {
  resetLearningBtn.addEventListener("click", () => {
    moduleCheckboxes.forEach((box) => {
      box.checked = false;
    });
    updateLearningProgress();
  });
}

// Interactive Multiple-Choice Awareness Quiz
const quizData = [
  {
    question: "A lender says your loan is approved but asks you to pay a $120 'release fee' to a personal wallet first. What should you do?",
    options: [
      "Pay the fee immediately so you don't lose the loan",
      "Refuse to pay—upfront fees to personal accounts are a classic scam",
      "Send half now and half after receiving the loan"
    ],
    answer: 1,
    explanation: "Legitimate lenders never ask for upfront fees transferred to personal wallets or accounts before disbursing a loan."
  },
  {
    question: "Which app permission is a major red flag for a loan app?",
    options: [
      "Camera access for scanning your ID during KYC",
      "Access to your personal contacts, photo gallery, and SMS",
      "Internet access to load your repayment schedule"
    ],
    answer: 1,
    explanation: "Fake loan apps request contacts, photos, and SMS to harvest personal data for harassment or extortion."
  },
  {
    question: "You receive an SMS with a link promising '100% guaranteed approval in 5 minutes, no credit check.' What is the safest action?",
    options: [
      "Ignore the link and verify any lender only through their official website",
      "Click the link and enter your bank details to check eligibility",
      "Forward the link to friends so they can apply too"
    ],
    answer: 0,
    explanation: "Unsolicited links promising guaranteed approval with zero checks are common phishing and advance-fee traps."
  },
  {
    question: "Before signing any loan agreement, what should you always check?",
    options: [
      "Only the monthly payment amount",
      "The APR, total interest, fees, and written repayment schedule",
      "Whether the agent has a friendly profile picture on WhatsApp"
    ],
    answer: 1,
    explanation: "Reviewing the APR, fees, and full written repayment schedule protects you from hidden charges."
  }
];

let currentQuizIndex = 0;
let quizScore = 0;

const quizProgressBadge = document.getElementById("quizProgressBadge");
const quizQuestionEl = document.getElementById("quizQuestion");
const quizOptionsEl = document.getElementById("quizOptions");
const quizFeedbackEl = document.getElementById("quizFeedback");
const quizResultsEl = document.getElementById("quizResults");
const quizFinalScoreEl = document.getElementById("quizFinalScore");
const quizResultMessageEl = document.getElementById("quizResultMessage");
const quizNextBtn = document.getElementById("quizNextBtn");
const quizRestartBtn = document.getElementById("quizRestartBtn");

function renderQuizQuestion() {
  const item = quizData[currentQuizIndex];
  quizProgressBadge.textContent = `Question ${currentQuizIndex + 1} of ${quizData.length}`;
  quizQuestionEl.classList.remove("hidden");
  quizOptionsEl.classList.remove("hidden");
  quizResultsEl.classList.add("hidden");
  quizQuestionEl.textContent = item.question;
  quizOptionsEl.innerHTML = "";
  quizFeedbackEl.classList.add("hidden");
  quizNextBtn.classList.add("hidden");
  quizRestartBtn.classList.add("hidden");

  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleQuizAnswer(idx, btn));
    quizOptionsEl.appendChild(btn);
  });
}

function handleQuizAnswer(selectedIndex, selectedBtn) {
  const item = quizData[currentQuizIndex];
  const optionBtns = Array.from(quizOptionsEl.querySelectorAll(".quiz-option"));

  optionBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === item.answer) {
      btn.classList.add("correct");
    }
  });

  if (selectedIndex === item.answer) {
    quizScore += 1;
    quizFeedbackEl.textContent = `Correct! ${item.explanation}`;
  } else {
    selectedBtn.classList.add("wrong");
    quizFeedbackEl.textContent = `Not quite. ${item.explanation}`;
  }

  quizFeedbackEl.classList.remove("hidden");

  if (currentQuizIndex < quizData.length - 1) {
    quizNextBtn.textContent = "Next Question";
    quizNextBtn.classList.remove("hidden");
  } else {
    quizNextBtn.textContent = "View Results";
    quizNextBtn.classList.remove("hidden");
  }
}

function showQuizResults() {
  const total = quizData.length;
  const pct = Math.round((quizScore / total) * 100);
  quizQuestionEl.classList.add("hidden");
  quizOptionsEl.classList.add("hidden");
  quizFeedbackEl.classList.add("hidden");
  quizNextBtn.classList.add("hidden");
  quizResultsEl.classList.remove("hidden");
  quizRestartBtn.classList.remove("hidden");

  quizProgressBadge.textContent = `Final Score: ${quizScore} / ${total}`;
  quizFinalScoreEl.textContent = `${quizScore} / ${total} (${pct}%)`;

  localStorage.setItem("loanwise_quiz_score", JSON.stringify({ score: quizScore, total, pct, date: new Date().toISOString() }));

  if (pct === 100) {
    quizResultMessageEl.textContent = "Excellent! You know how to spot fake loan scams and protect your finances.";
  } else if (pct >= 50) {
    quizResultMessageEl.textContent = "Good job! Review the warning signs above to sharpen your scam-spotting skills.";
  } else {
    quizResultMessageEl.textContent = "Keep learning! Check the Red Flags Guide and Safety Tips, then retry the quiz.";
  }
}

if (quizQuestionEl) {
  renderQuizQuestion();

  quizNextBtn.addEventListener("click", () => {
    if (currentQuizIndex < quizData.length - 1) {
      currentQuizIndex += 1;
      renderQuizQuestion();
    } else {
      showQuizResults();
    }
  });

  quizRestartBtn.addEventListener("click", () => {
    currentQuizIndex = 0;
    quizScore = 0;
    renderQuizQuestion();
  });
}

// Downloadable / Printable Awareness PDF Notes
const pdfTemplates = {
  "red-flags": {
    title: "LoanWise — Fake Loan Red Flags Checklist",
    items: [
      "Never pay upfront processing, insurance, or release fees to personal accounts or wallets.",
      "Avoid offers promising 100% guaranteed approval with zero credit or income checks.",
      "Do not install APK files from WhatsApp/SMS or grant access to contacts, photos, or SMS.",
      "Verify the lender's official license, physical address, and website domain before applying."
    ]
  },
  "rbi-rules": {
    title: "LoanWise — RBI Digital Lending Guidelines Summary",
    items: [
      "Direct Bank-to-Bank Flow: Disbursements and repayments must occur directly between borrower and regulated lender.",
      "Mandatory Key Fact Statement (KFS): APR, fees, and repayment schedule must be disclosed upfront.",
      "Data Privacy: Apps cannot access contacts, call logs, or media files; explicit consent is required.",
      "Cooling-Off Period: Borrowers can exit a digital loan within the look-up window without penalty."
    ]
  },
  reporting: {
    title: "LoanWise — Scam Reporting & Action Sheet",
    items: [
      "Stop all payments immediately—do not send additional deposits under pressure.",
      "Save evidence: UPI/bank transaction IDs, chat screenshots, caller numbers, and app names.",
      "Call 1930 or file a complaint at cybercrime.gov.in for financial cyber fraud.",
      "Report unauthorized lending apps on sachet.rbi.org.in and notify your bank."
    ]
  }
};

document.querySelectorAll("[data-pdf]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const docData = pdfTemplates[btn.dataset.pdf];
    if (!docData) return;

    const printWin = window.open("", "_blank", "width=800,height=600");
    if (!printWin) return;

    const listHtml = docData.items.map((item) => `<li style="margin-bottom: 10px;">${item}</li>`).join("");
    printWin.document.write(`
      <!DOCTYPE html>
      <html>
      <head><title>${docData.title}</title></head>
      <body style="font-family: Inter, Arial, sans-serif; padding: 36px; color: #0f172a; line-height: 1.6;">
        <h1 style="color: #059669; margin-bottom: 8px;">${docData.title}</h1>
        <p style="color: #475569; margin-bottom: 24px;">Prepared by LoanWise Fake Loan Awareness Dashboard</p>
        <ul style="padding-left: 20px; font-size: 15px;">${listHtml}</ul>
        <p style="margin-top: 32px; font-size: 12px; color: #64748b;">Tip: Choose "Save as PDF" in the print dialog to download this sheet.</p>
      </body>
      </html>
    `);
    printWin.document.close();
    printWin.focus();
    printWin.print();
  });
});

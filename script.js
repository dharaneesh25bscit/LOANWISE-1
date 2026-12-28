// Sticky navbar border/shadow on scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 12);
});

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Interactive Loan EMI Calculator
const amountRange = document.getElementById("amountRange");
const rateRange = document.getElementById("rateRange");
const tenureRange = document.getElementById("tenureRange");

const amountValue = document.getElementById("amountValue");
const rateValue = document.getElementById("rateValue");
const tenureValue = document.getElementById("tenureValue");

const monthlyPaymentEl = document.getElementById("monthlyPayment");
const principalTotalEl = document.getElementById("principalTotal");
const interestTotalEl = document.getElementById("interestTotal");
const totalPayableEl = document.getElementById("totalPayable");
const barPrincipal = document.getElementById("barPrincipal");
const barInterest = document.getElementById("barInterest");

const currencyFmt = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function updateCalculator() {
  const principal = Number(amountRange.value);
  const annualRate = Number(rateRange.value);
  const months = Number(tenureRange.value);

  const monthlyRate = annualRate / 12 / 100;
  let monthlyPayment;

  if (monthlyRate === 0) {
    monthlyPayment = principal / months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);
    monthlyPayment = (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayable = monthlyPayment * months;
  const totalInterest = Math.max(0, totalPayable - principal);

  const principalPct = (principal / totalPayable) * 100;
  const interestPct = 100 - principalPct;

  amountValue.textContent = currencyFmt.format(principal);
  rateValue.textContent = `${annualRate.toFixed(1)}%`;
  tenureValue.textContent = `${months} mos`;

  monthlyPaymentEl.textContent = currencyFmt.format(Math.round(monthlyPayment));
  principalTotalEl.textContent = currencyFmt.format(principal);
  interestTotalEl.textContent = currencyFmt.format(Math.round(totalInterest));
  totalPayableEl.textContent = currencyFmt.format(Math.round(totalPayable));

  barPrincipal.style.width = `${principalPct.toFixed(1)}%`;
  barInterest.style.width = `${interestPct.toFixed(1)}%`;
}

amountRange.addEventListener("input", updateCalculator);
rateRange.addEventListener("input", updateCalculator);
tenureRange.addEventListener("input", updateCalculator);
updateCalculator();

// FAQ Accordion
document.querySelectorAll(".faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      other.querySelector(".faq-answer").style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

// CTA Form handler
const ctaForm = document.getElementById("ctaForm");
const ctaEmail = document.getElementById("ctaEmail");
const ctaMessage = document.getElementById("ctaMessage");

ctaForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = ctaEmail.value.trim();
  if (!email) return;

  ctaMessage.textContent = `Thanks! We've sent personalized rate options to ${email}.`;
  ctaEmail.value = "";
});

const kbSearch = document.getElementById("kbSearch");
const kbFilters = document.querySelectorAll("#kbFilters .pill");
const kbItems = document.querySelectorAll(".kb-item");
let activeCat = "all";

function filterKnowledgeBase() {
  const query = (kbSearch ? kbSearch.value : "").trim().toLowerCase();

  kbItems.forEach((item) => {
    const cat = item.dataset.cat || "";
    const matchesCat = activeCat === "all" || cat === activeCat;
    const matchesQuery = !query || item.textContent.toLowerCase().includes(query);
    item.classList.toggle("hidden", !(matchesCat && matchesQuery));
  });
}

kbFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCat = btn.dataset.cat;
    kbFilters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filterKnowledgeBase();
  });
});

if (kbSearch) {
  kbSearch.addEventListener("input", filterKnowledgeBase);
}

// FAQ Accordion
document.querySelectorAll("#kbFaqList .faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-btn");
  const body = item.querySelector(".faq-body");
  btn.addEventListener("click", () => {
    const isHidden = body.classList.toggle("hidden");
    btn.querySelector("span:last-child").textContent = isHidden ? "+" : "−";
  });
});

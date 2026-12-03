const filters = document.querySelector("#filters");
const filterButtons = [...filters.querySelectorAll("[data-filter]")];
const phases = document.querySelectorAll("[data-phase]");

function setFilter(filter) {
  for (const phase of phases) {
    phase.hidden = filter !== "all" && phase.dataset.phase !== filter;
  }

  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
}

function revealDay(hash) {
  if (!/^#d-\d{4}$/.test(hash)) return;

  const day = document.getElementById(hash.slice(1));
  if (!day) return;

  const phase = day.closest("[data-phase]");
  if (phase.hidden) setFilter(phase.dataset.phase);
  const logistics = day.querySelector(".day-logistics");
  if (logistics) logistics.open = true;
}

filters.hidden = false;
for (const button of filterButtons) {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#d-"]');
  if (link) revealDay(link.hash);
}, { capture: true });
window.addEventListener("hashchange", () => revealDay(window.location.hash));
revealDay(window.location.hash);

const shareButton = document.querySelector("#share-button");
const shareStatus = document.querySelector("#share-status");
const shareFallback = document.querySelector("#share-fallback");
const shareUrl = document.querySelector("#share-url");
let statusTimer;

if (window.location.protocol === "http:" || window.location.protocol === "https:") {
  shareButton.hidden = false;
}

shareButton.addEventListener("click", async () => {
  const url = new URL(window.location.href);
  url.hash = "";
  url.search = "";
  clearTimeout(statusTimer);

  try {
    await navigator.clipboard.writeText(url.href);
    shareFallback.hidden = true;
    shareStatus.textContent = "已复制行程链接";
    statusTimer = setTimeout(() => { shareStatus.textContent = ""; }, 3200);
  } catch {
    shareStatus.textContent = "请手动复制已选中的行程链接";
    shareUrl.value = url.href;
    shareFallback.hidden = false;
    shareUrl.focus();
    shareUrl.select();
  }
});

shareButton.closest(".share").addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || shareFallback.hidden) return;
  shareFallback.hidden = true;
  shareStatus.textContent = "";
  shareButton.focus();
});

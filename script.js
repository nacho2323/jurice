const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

toggle?.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  nav?.classList.toggle("open", open);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

// Compact while scrolling down; expand again while scrolling up or at page top.
let previousScrollY = window.scrollY;
let scrollFrame = 0;
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    const currentY = window.scrollY;
    const delta = currentY - previousScrollY;
    if (currentY < 48) {
      header?.classList.remove("is-compact");
    } else if (delta > 5) {
      header?.classList.add("is-compact");
    } else if (delta < -5) {
      header?.classList.remove("is-compact");
    }
    previousScrollY = currentY;
    scrollFrame = 0;
  });
}, { passive: true });

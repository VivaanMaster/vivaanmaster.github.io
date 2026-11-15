// =========================================================
// script.js — how the site BEHAVES.
// The site works without this file; it just adds polish.
// =========================================================

// ---- 1. Mobile menu: tap the hamburger to show/hide links ----
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const isOpen = links.classList.toggle("open");   // add/remove the "open" class
  toggle.setAttribute("aria-expanded", isOpen);    // tells screen readers the state
});

// Close the menu after tapping a link
links.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", false);
  })
);

// ---- 2. Typing effect in the hero ----
// The words come from the data-words="..." attribute in index.html, so you can edit them there.
const typed = document.querySelector(".typed");
const words = JSON.parse(typed.dataset.words);
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const word = words[wordIndex];
  charIndex += deleting ? -1 : 1;
  typed.textContent = word.slice(0, charIndex);

  let delay = deleting ? 50 : 100;
  if (!deleting && charIndex === word.length) {
    delay = 1600;            // pause when the word is fully typed
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;  // move to the next word, loop at the end
    delay = 300;
  }
  setTimeout(typeLoop, delay);
}

// Respect people who turned off animations in their OS settings
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typed.textContent = words[0];
} else {
  typeLoop();
}

// ---- 3. Fade sections in as you scroll to them ----
// IntersectionObserver tells us when an element enters the screen.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);  // only animate once
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ---- 4. Keep the footer year current ----
document.getElementById("year").textContent = new Date().getFullYear();

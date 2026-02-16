// Helpers
const $ = (q) => document.querySelector(q);
const $$ = (q) => document.querySelectorAll(q);

const modeBtn = $("#modeBtn");
const hamburger = $("#hamburger");
const navLinks = $("#navLinks");
const toTop = $("#toTop");
const progress = $("#progress");
const year = $("#year");

const modal = $("#modal");
const openModal = $("#openModal");
const closeModal = $("#closeModal");
const justClose = $("#justClose");
const goToContact = $("#goToContact");

const contactForm = $("#contactForm");
const formHint = $("#formHint");

// Set year
year.textContent = new Date().getFullYear();

// Theme (saved)
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  modeBtn.textContent = "☀️";
}

modeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  modeBtn.textContent = isLight ? "☀️" : "🌙";
});

// Mobile menu
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") navLinks.classList.remove("show");
});

// Scroll progress + toTop
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progress.style.width = `${percent}%`;

  toTop.classList.toggle("show", scrollTop > 500);
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.15 }
);

$$(".reveal").forEach((el) => io.observe(el));

// Counter animation
let countersStarted = false;
const startCounters = () => {
  if (countersStarted) return;
  countersStarted = true;

  $$(".stat-num").forEach((el) => {
    const target = Number(el.dataset.target || "0");
    let current = 0;
    const duration = 1000; // ms
    const start = performance.now();

    const tick = (t) => {
      const progress = Math.min((t - start) / duration, 1);
      current = Math.floor(progress * target);
      el.textContent = current;

      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };

    requestAnimationFrame(tick);
  });
};

const statsSection = $("#stats");
const ioStats = new IntersectionObserver(
  (entries) => {
    if (entries.some((e) => e.isIntersecting)) startCounters();
  },
  { threshold: 0.25 }
);
ioStats.observe(statsSection);

// Modal
const openPopup = () => {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
};
const closePopup = () => {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
};

openModal.addEventListener("click", openPopup);
closeModal.addEventListener("click", closePopup);
justClose.addEventListener("click", closePopup);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closePopup();
});
goToContact.addEventListener("click", () => {
  closePopup();
});

// Contact form (front-end demo)
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();

  formHint.textContent = `Thanks, ${name || "friend"}! (Demo) Your message is ready to be connected to a backend.`;
  contactForm.reset();
});

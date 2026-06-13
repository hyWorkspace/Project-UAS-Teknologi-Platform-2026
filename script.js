// =========================
// FOOTER YEAR
// =========================
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// =========================
// HAMBURGER MENU
// =========================
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    // Ubah ikon hamburger
    if (navMenu.classList.contains("active")) {
      hamburger.textContent = "✕";
    } else {
      hamburger.textContent = "☰";
    }
  });
}

// =========================
// TUTUP MENU SAAT LINK DIKLIK
// =========================
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      navMenu.classList.remove("active");

      hamburger.textContent = "☰";
    }
  });
});

// =========================
// HEADER SHADOW SAAT SCROLL
// =========================
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
  } else {
    header.style.boxShadow = "none";
  }
});

// =========================
// ANIMASI MUNCUL SAAT SCROLL
// =========================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

const hiddenElements = document.querySelectorAll(
  ".feature-card, .mockup-item, .tech-card, .about-card, .flow-card",
);

hiddenElements.forEach((element) => {
  element.classList.add("hidden");

  observer.observe(element);
});

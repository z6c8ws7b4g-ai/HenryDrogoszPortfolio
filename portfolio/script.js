// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Portfolio category tabs
const tabs = document.querySelectorAll(".category-tab");
const categories = document.querySelectorAll(".video-category");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.category;

    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    categories.forEach((cat) => {
      cat.classList.remove("active");
      if (cat.id === target) {
        cat.classList.add("active");
      }
    });
  });
});

// Scroll fade-in animation
const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

fadeElements.forEach((el) => observer.observe(el));

// Contact form handling (basic)
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! I'll get back to you soon.");
    contactForm.reset();
  });
}

// ===== Scroll fade-up for timeline cards =====
const cards = document.querySelectorAll(".stagger-child");

const scrollObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-up-visible");
        observer.unobserve(entry.target); // animate once
      }
    });
  },
  { threshold: 0.1 },
);

cards.forEach((card) => scrollObserver.observe(card));

// ===== Optional: sticky header on scroll =====
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("header-sticky");
  } else {
    header.classList.remove("header-sticky");
  }
});

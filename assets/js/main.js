// ===============================
// main.js — subtle, elegant animations
// ===============================

// Wait for DOM
document.addEventListener("DOMContentLoaded", () => {
  // -------------------------
  // 1. Fade-up reveal on scroll
  // -------------------------
  const faders = document.querySelectorAll(
    ".fade-up, .fade-in, .fade-left, .fade-right",
  );

  const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px",
  };

  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible"); // we can pair this with animations.css
      observer.unobserve(entry.target);
    });
  }, appearOptions);

  faders.forEach((fader) => {
    appearOnScroll.observe(fader);
  });

  // -------------------------
  // 2. Smooth scroll for nav links
  // -------------------------
  const navLinks = document.querySelectorAll("nav ul li a");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      if (targetId.startsWith("#")) {
        const targetEl = document.querySelector(targetId);
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        // for external page links
        window.location.href = targetId;
      }
    });
  });

  // -------------------------
  // 3. Stagger children animation (optional)
  // -------------------------
  const staggerContainers = document.querySelectorAll(".stagger");

  staggerContainers.forEach((container) => {
    const children = container.querySelectorAll(".stagger-child");
    children.forEach((child, i) => {
      child.style.animationDelay = `${i * 0.12}s`;
      child.classList.add("fade-up");
    });
  });
});

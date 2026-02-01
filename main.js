// assets/js/main.js
// Polished main script: scroll reveals, smooth nav, theme toggle, sticky header, stagger delays.

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------
     THEME TOGGLE (creates button if missing)
     ------------------------- */
  const THEME_KEY = "portfolio_theme";
  const body = document.body;

  function applyTheme(theme) {
    if (theme === "light") body.classList.add("light-theme");
    else body.classList.remove("light-theme");
  }

  // restore saved theme (default: dark)
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved);

  // ensure there's a toggle button; create it if not present
  let toggle = document.getElementById("theme-toggle");
  if (!toggle) {
    toggle = document.createElement("button");
    toggle.id = "theme-toggle";
    toggle.className = "theme-toggle";
    toggle.type = "button";
    toggle.title = "Toggle theme";
    // simple icons (text) — you can replace with SVG if you want
    toggle.innerHTML =
      '<span class="icon" aria-hidden="true">🌗</span><span class="label">Theme</span>';
    document.body.appendChild(toggle);
  }

  function updateToggleUI() {
    const isLight = body.classList.contains("light-theme");
    toggle.setAttribute("aria-pressed", String(isLight));
    toggle.querySelector(".icon").textContent = isLight ? "🌞" : "🌗";
    toggle.querySelector(".label").textContent = isLight ? "Light" : "Dark";
  }

  updateToggleUI();

  toggle.addEventListener("click", () => {
    const isLight = body.classList.toggle("light-theme");
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
    updateToggleUI();
  });

  /* -------------------------
     SMOOTH NAV SCROLL
     ------------------------- */
  const navLinks = Array.from(document.querySelectorAll("nav a"));

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      // If it's an on-page anchor (starts with #) -> smooth scroll
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      // If it's a same-page link (index.html) or external, allow normal navigation.
      // But prevent default and set location for consistent behavior across browsers.
      if (
        href &&
        (href.startsWith("/") ||
          href.endsWith(".html") ||
          href.startsWith("http"))
      ) {
        e.preventDefault();
        window.location.href = href;
      }
    });
  });

  /* -------------------------
     STAGGER DELAY SETTER
     ------------------------- */
  const staggerContainers = document.querySelectorAll(".stagger");
  staggerContainers.forEach((container) => {
    const children = Array.from(container.querySelectorAll(".stagger-child"));
    children.forEach((child, i) => {
      // set transition delay so when we add the visible class they appear staggered
      const delay = (i * 0.08).toFixed(2) + "s";
      child.style.transitionDelay = delay;
      // also give a data-index for debugging if needed
      child.dataset.staggerIndex = i;
    });
  });

  /* -------------------------
     SCROLL REVEAL (IntersectionObserver)
     - Adds .fade-up-visible for .stagger-child (matches your CSS)
     - For other fade classes, adds .visible (if you use it)
     ------------------------- */
  const revealSelector =
    ".stagger-child, .fade-up, .fade-in, .slide-left, .slide-right";
  const revealEls = document.querySelectorAll(revealSelector);

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;

        if (el.classList.contains("stagger-child")) {
          // matches animations.css / style.css expectations
          el.classList.add("fade-up-visible");
        } else {
          // fallback for generic faders (if you have .fade-up animations using keyframes)
          el.classList.add("visible");
        }

        observer.unobserve(el);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px",
    },
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* -------------------------
     STICKY HEADER
     ------------------------- */
  const header = document.querySelector("header");
  if (header) {
    const stickyToggle = () => {
      if (window.scrollY > 50) header.classList.add("header-sticky");
      else header.classList.remove("header-sticky");
    };
    // run once and on scroll
    stickyToggle();
    window.addEventListener("scroll", stickyToggle, { passive: true });
  }

  /* -------------------------
     Optional: lightweight "visible" animation fallback
     ------------------------- */
  // If you used .fade-up in HTML expecting keyframe animation, keep this small helper.
  // Elements with class .fade-up that didn't get handled as .stagger-child will receive .visible,
  // and you can control their animation via CSS (e.g., .fade-up.visible { animation: fadeUp ... }).
});

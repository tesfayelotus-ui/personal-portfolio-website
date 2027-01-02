const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#primary-menu");
const currentYear = document.querySelector("#current-year");
const profilePhoto = document.querySelector(".profile-photo");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (profilePhoto) {
  const profileFrame = profilePhoto.closest(".profile-frame");
  const showProfilePhoto = () => profileFrame?.classList.add("has-photo");
  const hideProfilePhoto = () => {
    profileFrame?.classList.remove("has-photo");
    profilePhoto.hidden = true;
  };

  profilePhoto.addEventListener("load", showProfilePhoto, { once: true });
  profilePhoto.addEventListener("error", hideProfilePhoto, { once: true });

  if (profilePhoto.complete) {
    if (profilePhoto.naturalWidth > 0) {
      showProfilePhoto();
    } else {
      hideProfilePhoto();
    }
  }
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll("main > section").forEach((section) => {
    section.classList.add("reveal-on-scroll");
    sectionObserver.observe(section);
  });
}

const backToTop = document.querySelector("#back-to-top");
if (backToTop) {
  const updateBackToTopVisibility = () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 320);
  };

  window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
  updateBackToTopVisibility();

  backToTop.addEventListener("click", () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    window.scrollTo({ top: 0, behavior });
  });
}

if (menuToggle && navMenu) {
  const closeMenu = (restoreFocus = false) => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navMenu.classList.remove("is-open");
    if (restoreFocus) {
      menuToggle.focus();
    }
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation menu" : "Close navigation menu",
    );
    navMenu.classList.toggle("is-open", !isExpanded);
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu(true);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });
}


const themeToggle = document.querySelector(".theme-toggle");
if (themeToggle) {
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    const selectedTheme = theme === "dark" ? "dark" : "light";
    const isLight = selectedTheme === "light";
    document.documentElement.dataset.theme = selectedTheme;
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    themeToggle.setAttribute("title", isLight ? "Switch to dark mode" : "Switch to light mode");
    themeToggle.setAttribute("aria-pressed", String(isLight));

    // Force exactly one icon visible; inline !important wins over legacy CSS.
    const sunIcon = themeToggle.querySelector(".sun-icon");
    const moonIcon = themeToggle.querySelector(".moon-icon");
    if (sunIcon) sunIcon.style.setProperty("display", isLight ? "block" : "none", "important");
    if (moonIcon) moonIcon.style.setProperty("display", isLight ? "none" : "block", "important");
    if (themeColor) themeColor.setAttribute("content", isLight ? "#f6f8fc" : "#071426");
  };

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "light";
  } catch {
    // Light mode remains the default when browser storage is unavailable.
  }
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The selected theme still applies to the current page.
    }
  });
}

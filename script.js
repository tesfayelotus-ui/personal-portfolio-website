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

if (menuToggle && navMenu) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navMenu.classList.remove("is-open");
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
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

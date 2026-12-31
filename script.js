(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
      });
    });

    document.addEventListener("click", (event) => {
      if (!navLinks.contains(event.target) && !menuButton.contains(event.target)) {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  const profilePhoto = document.getElementById("profile-photo");
  const profilePlaceholder = document.getElementById("profile-placeholder");

  if (profilePhoto && profilePlaceholder) {
    profilePhoto.addEventListener("load", () => {
      profilePhoto.hidden = false;
      profilePlaceholder.hidden = true;
    });
    profilePhoto.addEventListener("error", () => {
      profilePhoto.hidden = true;
      profilePlaceholder.hidden = false;
    });
    if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
      profilePhoto.hidden = false;
      profilePlaceholder.hidden = true;
    }
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const backTop = document.querySelector(".back-top");
  const updateBackTop = () => {
    if (backTop) backTop.classList.toggle("visible", window.scrollY > 450);
  };
  window.addEventListener("scroll", updateBackTop, { passive: true });
  updateBackTop();

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();

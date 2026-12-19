"use strict";

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-menu a");
const themeToggle = document.getElementById("themeToggle");
const languageToggle = document.getElementById("languageToggle");
const header = document.querySelector(".header");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const uiLabels = {
  en: {
    menuOpen: "Open menu",
    menuClose: "Close menu",
    themeDark: "Switch to dark mode",
    themeLight: "Switch to light mode",
    languageSwitch: "Switch to Persian",
    languageTitle: "Change language",
  },
  fa: {
    menuOpen: "باز کردن منو",
    menuClose: "بستن منو",
    themeDark: "فعال‌کردن حالت تاریک",
    themeLight: "فعال‌کردن حالت روشن",
    languageSwitch: "تغییر زبان به انگلیسی",
    languageTitle: "تغییر زبان",
  },
};

function getCurrentLabels() {
  const language = document.documentElement.lang === "fa" ? "fa" : "en";
  return uiLabels[language];
}

function updateControlLabels() {
  const labels = getCurrentLabels();

  if (menuToggle && navMenu) {
    const isOpen = navMenu.classList.contains("active");
    const menuLabel = isOpen ? labels.menuClose : labels.menuOpen;

    menuToggle.setAttribute("aria-label", menuLabel);
    menuToggle.setAttribute("title", menuLabel);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (themeToggle) {
    const isDark = document.body.classList.contains("dark-mode");
    const themeLabel = isDark ? labels.themeLight : labels.themeDark;

    themeToggle.setAttribute("aria-label", themeLabel);
    themeToggle.setAttribute("title", themeLabel);
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  if (languageToggle) {
    languageToggle.setAttribute("aria-label", labels.languageSwitch);

    languageToggle.setAttribute("title", labels.languageTitle);
  }
}

function getStoredValue(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function setStoredValue(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
}

if (menuToggle && navMenu) {
  const closeMenu = () => {
    navMenu.classList.remove("active");
    updateControlLabels();
  };

  const openMenu = () => {
    navMenu.classList.add("active");
    updateControlLabels();
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.contains("active");

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    const target = event.target;

    if (
      target instanceof Node &&
      !navMenu.contains(target) &&
      !menuToggle.contains(target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("active")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
      closeMenu();
    }
  });
}

if (themeToggle) {
  const savedTheme = getStoredValue("theme");

  const setTheme = (isDark = false) => {
    document.body.classList.toggle("dark-mode", isDark);
    updateControlLabels();
  };

  setTheme(savedTheme === "dark");

  themeToggle.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");

    setTheme(isDark);
    setStoredValue("theme", isDark ? "dark" : "light");
  });
}

document.addEventListener("languagechange", updateControlLabels);

updateControlLabels();

if (header) {
  let lastScroll = window.scrollY;
  let ticking = false;

  const updateHeader = () => {
    const currentScroll = window.scrollY;

    if (currentScroll > lastScroll && currentScroll > 150) {
      header.style.transform = "translateY(-100%)";
    } else {
      header.style.transform = "translateY(0)";
    }

    lastScroll = currentScroll;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true },
  );
}

const revealElements = document.querySelectorAll(
  ".section-heading, .about-grid, .about-details, .timeline-item, .project, .article, .contact-content",
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

if (prefersReducedMotion) {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

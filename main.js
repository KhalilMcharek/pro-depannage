/**
 * ==========================================================================
 * PRO DÉPANNAGE — Configuration & Interactions Vanilla JS
 * Modifiez uniquement l'objet SITE_CONFIG ci-dessous pour personnaliser
 * le nom de l'entreprise, le numéro de téléphone et les villes desservies.
 * ==========================================================================
 */

const SITE_CONFIG = {
  companyName: "Pro Dépannage",
  phoneDisplay: "07 61 40 87 09",
  phoneHref: "tel:+33761408709",
  availability: "Intervention 24h/24 & 7j/7",
  regionName: "le Nord de la France",
  footerZone:
    "Basés dans le Nord de la France — disponibles partout en France et en Belgique.",

  // Villes principales du Nord et couverture étendue (France & Belgique)
  cities: [
    "Lille",
    "Roubaix",
    "Tourcoing",
    "Valenciennes",
    "Douai",
    "Dunkerque",
    "Arras",
    "Lens",
    "Maubeuge",
    "Hauts-de-France",
    "Toute la France",
    "Belgique",
  ],
};

/**
 * Applique les valeurs de SITE_CONFIG dans le DOM sans altérer la structure.
 */
function applySiteConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (key && typeof SITE_CONFIG[key] === "string") {
      el.textContent = SITE_CONFIG[key];
    }
  });

  document.querySelectorAll("[data-config-tel]").forEach((link) => {
    link.setAttribute("href", SITE_CONFIG.phoneHref);
  });

  const citiesList = document.getElementById("cities-list");
  if (citiesList && Array.isArray(SITE_CONFIG.cities)) {
    citiesList.innerHTML = "";
    SITE_CONFIG.cities.forEach((city) => {
      const li = document.createElement("li");
      li.className = "city-badge";
      li.textContent = city;
      citiesList.appendChild(li);
    });
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Animations discrètes à l'apparition des sections lors du défilement.
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll("[data-reveal]");
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -32px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initScrollReveal();
});

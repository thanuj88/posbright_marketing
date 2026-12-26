const modes = {
  retail: {
    titleKey: "demoRetailTitle",
    start: "dashboard",
    screens: {
      dashboard: { src: "images/dashboard.png", alt: "POSBright retail dashboard" },
      pos: { src: "images/pos.png", alt: "POS register" },
      inventory: { src: "images/inventory.png", alt: "Inventory" },
      sales: { src: "images/sales-report.png", alt: "Sales report" },
      plans: { src: "images/installment-plans.png", alt: "Installment payments" },
      settings: { src: "images/settings.png", alt: "Store settings" },
    },
    nav: [
      { labelKey: "demoPrimary", items: [
        { screen: "dashboard", icon: "bi-grid", textKey: "demoDashboard" },
        { screen: "pos", icon: "bi-display", textKey: "demoPos" },
      ]},
      { labelKey: "demoCatalog", items: [
        { screen: "inventory", icon: "bi-box-seam", textKey: "demoItems" },
      ]},
      { labelKey: "demoReporting", items: [
        { screen: "sales", icon: "bi-graph-up", textKey: "demoSales" },
      ]},
      { labelKey: "demoInstallments", items: [
        { screen: "plans", icon: "bi-credit-card", textKey: "demoPlans" },
      ]},
      { labelKey: "demoAdmin", items: [
        { screen: "settings", icon: "bi-gear", textKey: "demoSettings" },
      ]},
    ],
  },
  booking: {
    titleKey: "demoBookingTitle",
    start: "dashboard",
    screens: {
      dashboard: { src: "images/booking-dashboard.png", alt: "POSBright booking dashboard" },
      checkin: { src: "images/check-in.png", alt: "Check-in board" },
      bookings: { src: "images/bookings.png", alt: "Bookings calendar" },
      packages: { src: "images/packages.png", alt: "Timed packages" },
      sales: { src: "images/sales-report.png", alt: "Sales report" },
    },
    nav: [
      { labelKey: "demoFrontDesk", items: [
        { screen: "dashboard", icon: "bi-grid", textKey: "demoDashboard" },
        { screen: "checkin", icon: "bi-person-check", textKey: "demoCheckin" },
        { screen: "bookings", icon: "bi-calendar-week", textKey: "demoBookings" },
      ]},
      { labelKey: "demoCatalog", items: [
        { screen: "packages", icon: "bi-clock", textKey: "demoPackages" },
      ]},
      { labelKey: "demoReporting", items: [
        { screen: "sales", icon: "bi-graph-up", textKey: "demoSales" },
      ]},
    ],
  },
};

Object.values(modes).forEach((mode) => {
  Object.values(mode.screens).forEach(({ src }) => {
    const img = new Image();
    img.src = src;
  });
});

const demoScreen = document.getElementById("demoScreen");
const demoSidebar = document.getElementById("demoSidebar");
const demoTitle = document.getElementById("demoTitle");
let currentMode = "retail";
let currentLang = "en";
let currentScreen = "dashboard";

function t(key) {
  return (copy[currentLang] && copy[currentLang][key]) || copy.en[key] || key;
}

function showScreen(screenKey) {
  const screen = modes[currentMode].screens[screenKey];
  if (!screen || !demoScreen) return;
  demoSidebar.querySelectorAll(".demo-link").forEach((item) => {
    item.classList.toggle("active", item.dataset.screen === screenKey);
  });
  if (demoScreen.getAttribute("src") === screen.src) {
    demoScreen.alt = screen.alt;
    return;
  }
  demoScreen.classList.add("is-switching");
  const next = new Image();
  next.onload = () => {
    demoScreen.src = screen.src;
    demoScreen.alt = screen.alt;
    demoScreen.classList.remove("is-switching");
  };
  next.src = screen.src;
}

function renderSidebar() {
  const mode = modes[currentMode];
  demoTitle.textContent = t(mode.titleKey);
  demoSidebar.innerHTML = mode.nav.map((group) => {
    const links = group.items.map((item) => (
      `<button type="button" class="demo-link" data-screen="${item.screen}"><i class="bi ${item.icon}"></i><span>${t(item.textKey)}</span></button>`
    )).join("");
    return `<div class="demo-label">${t(group.labelKey)}</div>${links}`;
  }).join("");
  demoSidebar.querySelectorAll(".demo-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentScreen = btn.dataset.screen;
      showScreen(currentScreen);
    });
  });
  const start = mode.screens[currentScreen] ? currentScreen : mode.start;
  currentScreen = start;
  showScreen(start);
}

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentMode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach((item) => {
      const on = item === btn;
      item.classList.toggle("active", on);
      item.setAttribute("aria-selected", on ? "true" : "false");
    });
    renderSidebar();
  });
});

const themeBtn = document.getElementById("themeBtn");
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("posbright-theme", next); } catch (e) {}
  if (themeColor) themeColor.setAttribute("content", next === "dark" ? "#12161c" : "#f6f8fb");
  if (themeBtn) {
    const label = next === "dark" ? t("themeToLight") : t("themeToDark");
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
  }
}

function applyLang(lang) {
  currentLang = copy[lang] ? lang : "en";
  const dict = copy[currentLang];
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang button").forEach((btn) => {
    const on = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const langGroup = document.querySelector(".lang");
  if (langGroup) langGroup.setAttribute("aria-label", dict.langLabel);
  const modeSwitch = document.querySelector(".mode-switch");
  if (modeSwitch && dict.demoModeLabel) modeSwitch.setAttribute("aria-label", dict.demoModeLabel);
  const menuBtn = document.getElementById("menuBtn");
  if (menuBtn) menuBtn.setAttribute("aria-label", dict.menuOpen);
  const lightboxClose = document.getElementById("lightboxClose");
  if (lightboxClose) lightboxClose.setAttribute("aria-label", dict.lightboxClose);
  if (dict.pageTitle) document.title = dict.pageTitle;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && dict.pageDesc) desc.setAttribute("content", dict.pageDesc);
  try { localStorage.setItem("posbright-lang", currentLang); } catch (e) {}
  applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  renderSidebar();
}

applyTheme(document.documentElement.getAttribute("data-theme") || "light");
themeBtn?.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  applyTheme(current === "dark" ? "light" : "dark");
});

document.querySelectorAll(".lang button[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});
applyLang(document.documentElement.lang || "en");

const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 8);
});

const navLinks = document.getElementById("navLinks");
const sectionLinks = [...navLinks.querySelectorAll('a[href^="#"]')];

function setActiveNav(id) {
  sectionLinks.forEach((link) => {
    const on = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function updateActiveNav() {
  const offset = header.offsetHeight + 16;
  const sections = sectionLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean)
    .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
  let current = "";
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top - offset <= 0) current = section.id;
  });
  setActiveNav(current);
}

document.getElementById("menuBtn").addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
sectionLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    setActiveNav(link.getAttribute("href").slice(1));
  });
});
window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("hashchange", updateActiveNav);
updateActiveNav();

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
document.querySelectorAll("[data-full]").forEach((btn) => {
  btn.addEventListener("click", () => {
    lightboxImg.src = btn.dataset.full;
    lightboxImg.alt = btn.querySelector("img")?.alt || "";
    lightbox.classList.add("open");
  });
});
const closeLightbox = () => lightbox.classList.remove("open");
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

document.getElementById("year").textContent = String(new Date().getFullYear());

const modes = {
  retail: {
    titleKey: "demoRetailTitle",
    start: "dashboard",
    screens: {
      dashboard: { src: "images/dashboard.png", alt: "POSBright retail dashboard" },
      pos: { src: "images/pos.png", alt: "POS register" },
      inventory: { src: "images/inventory.png", alt: "Inventory" },
      categories: { src: "images/categories.png", alt: "Categories" },
      promotions: { src: "images/promotions.png", alt: "Promotions" },
      sales: { src: "images/sales-report.png", alt: "Sales report" },
      discounts: { src: "images/discounts.png", alt: "Discounts report" },
      refunds: { src: "images/refunds.png", alt: "Refunds report" },
      expenses: { src: "images/expenses.png", alt: "Expenses" },
      plans: { src: "images/installment-plans.png", alt: "Installment payments" },
      rates: { src: "images/installment-rates.png", alt: "Interest rate settings" },
      customers: { src: "images/customers.png", alt: "Customers" },
      users: { src: "images/users.png", alt: "Users" },
      activity: { src: "images/activity-log.png", alt: "Action log" },
      settings: { src: "images/settings.png", alt: "Store settings" },
    },
    tabs: [
      { screen: "dashboard", textKey: "demoDashboard" },
      { screen: "pos", textKey: "demoPos" },
    ],
    nav: [
      { labelKey: "demoCatalog", items: [
        { screen: "inventory", icon: "bi-box-seam", textKey: "demoItems" },
        { screen: "categories", icon: "bi-tags", textKey: "demoCategories" },
        { screen: "promotions", icon: "bi-megaphone", textKey: "demoPromotions" },
      ]},
      { labelKey: "demoReporting", items: [
        { screen: "sales", icon: "bi-graph-up", textKey: "demoSales" },
        { screen: "discounts", icon: "bi-percent", textKey: "demoDiscounts" },
        { screen: "refunds", icon: "bi-arrow-counterclockwise", textKey: "demoRefunds" },
        { screen: "expenses", icon: "bi-wallet2", textKey: "demoExpenses" },
      ]},
      { labelKey: "demoInstallments", items: [
        { screen: "plans", icon: "bi-credit-card", textKey: "demoPlans" },
        { screen: "rates", icon: "bi-percent", textKey: "demoRates" },
      ]},
      { labelKey: "demoAdmin", items: [
        { screen: "customers", icon: "bi-person-vcard", textKey: "demoCustomers" },
        { screen: "users", icon: "bi-people", textKey: "demoUsers" },
        { screen: "activity", icon: "bi-journal-text", textKey: "demoActivity" },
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
    tabs: [
      { screen: "dashboard", textKey: "demoDashboard" },
    ],
    nav: [
      { labelKey: "demoFrontDesk", items: [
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
const demoTabs = document.getElementById("demoTabs");
const demoTitle = document.getElementById("demoTitle");
const demoCoach = document.getElementById("demoCoach");
const typePicker = document.getElementById("typePicker");
const demoStage = document.getElementById("demoStage");
let currentMode = "retail";
let currentLang = "en";
let currentScreen = "dashboard";
let modePicked = false;
let coachOn = false;

function showCoach() {
  coachOn = true;
  demoCoach?.removeAttribute("hidden");
  demoSidebar?.classList.add("is-coaching");
}

function hideCoach() {
  coachOn = false;
  demoCoach?.setAttribute("hidden", "");
  demoSidebar?.classList.remove("is-coaching");
}

function t(key) {
  return (copy[currentLang] && copy[currentLang][key]) || copy.en[key] || key;
}

function showScreen(screenKey) {
  const screen = modes[currentMode].screens[screenKey];
  if (!screen || !demoScreen) return;
  document.querySelectorAll("#demoSidebar .demo-link, #demoTabs .demo-tab").forEach((item) => {
    item.classList.toggle("active", item.dataset.screen === screenKey);
  });
  if (demoScreen.getAttribute("src") === screen.src) {
    demoScreen.alt = screen.alt;
    return;
  }
  demoScreen.classList.add("is-switching");
  const apply = () => {
    demoScreen.src = screen.src;
    demoScreen.alt = screen.alt;
    demoScreen.classList.remove("is-switching");
    const scroller = document.querySelector(".demo-scroll");
    if (scroller) scroller.scrollTop = 0;
  };
  const next = new Image();
  next.onload = apply;
  next.src = screen.src;
  if (next.complete) apply();
}

function bindScreenButtons(root) {
  root?.querySelectorAll("[data-screen]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentScreen = btn.dataset.screen;
      showScreen(currentScreen);
      hideCoach();
    });
  });
}

function renderSidebar() {
  const mode = modes[currentMode];
  demoTitle.textContent = t(mode.titleKey);
  if (demoTabs) {
    const tabs = mode.tabs || [];
    demoTabs.innerHTML = tabs.map((item) => (
      `<button type="button" class="demo-tab" data-screen="${item.screen}">${t(item.textKey)}</button>`
    )).join("");
    bindScreenButtons(demoTabs);
  }
  demoSidebar.innerHTML = mode.nav.map((group) => {
    const links = group.items.map((item) => (
      `<button type="button" class="demo-link" data-screen="${item.screen}"><i class="bi ${item.icon}"></i><span>${t(item.textKey)}</span></button>`
    )).join("");
    return `<div class="demo-label">${t(group.labelKey)}</div>${links}`;
  }).join("");
  bindScreenButtons(demoSidebar);
  const start = mode.screens[currentScreen] ? currentScreen : mode.start;
  currentScreen = start;
  showScreen(start);
}

function syncToggles() {
  document.querySelectorAll(".biz-toggle").forEach((el) => {
    el.classList.toggle("is-on", modePicked);
    el.dataset.on = modePicked ? currentMode : "";
    el.querySelectorAll(".biz-toggle-opt").forEach((btn) => {
      const on = modePicked && btn.dataset.mode === currentMode;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });
  });
}

function applyBizCopy() {
  document.body.dataset.biz = modePicked ? currentMode : "";
  syncToggles();
  document.querySelectorAll("[data-biz-col]").forEach((col) => {
    const mine = col.dataset.bizCol;
    const active = modePicked && mine === currentMode;
    const muted = modePicked && mine !== currentMode;
    col.classList.toggle("is-active", active);
    col.classList.toggle("is-muted", muted);
  });
  document.querySelectorAll("[data-i18n-biz]").forEach((el) => {
    const base = el.getAttribute("data-i18n-biz");
    let key = base;
    if (modePicked) {
      const spec = currentMode === "retail" ? `${base}Retail` : `${base}Booking`;
      if (t(spec) !== spec) key = spec;
    }
    el.textContent = t(key);
  });
}

function setMode(mode, reveal) {
  if (!modes[mode]) return;
  currentMode = mode;
  currentScreen = modes[mode].start;
  modePicked = true;
  try { localStorage.setItem("posbright-mode", mode); } catch (e) {}
  typePicker?.classList.add("is-picked");
  if (reveal !== false) demoStage?.classList.add("is-open");
  const pickTitle = typePicker?.querySelector(".type-picker-head h2");
  if (pickTitle) pickTitle.textContent = t("pickPickedTitle");
  const pickKicker = typePicker?.querySelector(".type-picker-kicker");
  if (pickKicker) pickKicker.textContent = t("pickPickedKicker");
  applyBizCopy();
  renderSidebar();
  showCoach();
}

function pickMode(mode, scrollToDemo) {
  const wasOpen = demoStage?.classList.contains("is-open");
  setMode(mode, true);
  if (scrollToDemo || !wasOpen) {
    const screens = document.getElementById("screens");
    if (screens) {
      const top = screens.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }
}

document.querySelectorAll(".biz-toggle-opt").forEach((btn) => {
  btn.addEventListener("click", () => pickMode(btn.dataset.mode, false));
});
document.querySelectorAll("[data-pick-mode]").forEach((el) => {
  el.addEventListener("click", (event) => {
    event.stopPropagation();
    pickMode(el.dataset.pickMode, true);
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
  document.querySelectorAll(".biz-toggle").forEach((el) => {
    if (dict.demoModeLabel) el.setAttribute("aria-label", dict.demoModeLabel);
  });
  applyBizCopy();
  if (modePicked) {
    const pickTitle = typePicker?.querySelector(".type-picker-head h2");
    if (pickTitle) pickTitle.textContent = dict.pickPickedTitle || t("pickPickedTitle");
    const pickKicker = typePicker?.querySelector(".type-picker-kicker");
    if (pickKicker) pickKicker.textContent = dict.pickPickedKicker || t("pickPickedKicker");
  }
  const menuBtn = document.getElementById("menuBtn");
  if (menuBtn) menuBtn.setAttribute("aria-label", dict.menuOpen);
  const balloonBtnLang = document.getElementById("contactBalloonBtn");
  if (balloonBtnLang && dict.balloonContact) balloonBtnLang.setAttribute("aria-label", dict.balloonContact);
  const lightboxClose = document.getElementById("lightboxClose");
  if (lightboxClose) lightboxClose.setAttribute("aria-label", dict.lightboxClose);
  if (dict.pageTitle) document.title = dict.pageTitle;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && dict.pageDesc) desc.setAttribute("content", dict.pageDesc);
  try { localStorage.setItem("posbright-lang", currentLang); } catch (e) {}
  applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  if (modePicked) renderSidebar();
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

try {
  const savedMode = localStorage.getItem("posbright-mode");
  if (savedMode === "retail" || savedMode === "booking") setMode(savedMode, true);
} catch (e) {}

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

const contactBalloon = document.getElementById("contactBalloon");
const contactBalloonBtn = document.getElementById("contactBalloonBtn");
const contactPanel = document.getElementById("contactPanel");

function setContactBalloon(open) {
  contactBalloon?.classList.toggle("is-open", open);
  contactBalloonBtn?.setAttribute("aria-expanded", open ? "true" : "false");
  if (open) contactPanel?.removeAttribute("hidden");
  else contactPanel?.setAttribute("hidden", "");
}

contactBalloonBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  setContactBalloon(!contactBalloon.classList.contains("is-open"));
});
document.addEventListener("click", (event) => {
  if (contactBalloon && !contactBalloon.contains(event.target)) setContactBalloon(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setContactBalloon(false);
});

document.getElementById("year").textContent = String(new Date().getFullYear());

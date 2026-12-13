/* =====================================================================
   Fern's Barbershop — built on the PowerStudio Barbershop Framework
   All editable content lives in the arrays/config below.
   ===================================================================== */

const CONFIG = {
  businessName: "Fern's Barbershop",
  address: ["257 Robinson St N", "Grimsby, ON L3M 3E2"],
  mapsQuery: "Fern's Barbershop, 257 Robinson St N, Grimsby, ON L3M 3E2",
  phone: "(289) 921-1860",
  bookingUrl: "http://ferns.resurva.com/", // their existing Resurva booking page (from Google)
  googleRating: "4.9",
  googleCount: 135,
  demoMode: true, // shows the "Concept website" ribbon
};

const SOCIAL = [
  { name: "Instagram", handle: "@ferns_barbershop_", url: "https://www.instagram.com/ferns_barbershop_/" },
  { name: "Facebook", handle: "Fern's Barbershop", url: "https://www.facebook.com/thebarberroger/" },
];

// Hours — index 0 = Sunday.
// Tue–Thu from Fresha; Fri–Sat from Birdeye. Listings disagree, so confirm with Roger before going live.
const HOURS = [
  { day: "Sunday", time: "Closed" },
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "10 AM – 5 PM" },
  { day: "Wednesday", time: "9:30 AM – 6 PM" },
  { day: "Thursday", time: "10 AM – 7 PM" },
  { day: "Friday", time: "9 AM – 6 PM" },
  { day: "Saturday", time: "8 AM – 4 PM" },
];

// Small inline icons for the service cards
const ICONS = {
  scissors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/></svg>',
  clipper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="15" rx="3"/><path d="M7 7V4h10v3M9 4V2M12 4V2M15 4V2M10 12h4"/></svg>',
  razor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15 15 3l4 4-8 8"/><path d="M11 15 7 19a2 2 0 0 1-3-3l4-4"/></svg>',
  towel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3c-1 1.5 1 2.5 0 4M12 3c-1 1.5 1 2.5 0 4M16 3c-1 1.5 1 2.5 0 4"/><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M4 14h16"/></svg>',
  beard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6v5c0 5 3 9 7 9s7-4 7-9V6"/><path d="M9 14c1 .8 2 1 3 1s2-.2 3-1"/></svg>',
  head: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a7 7 0 0 0-7 7c0 2 .8 3.4 2 4.5V20h7v-2h2a2 2 0 0 0 2-2v-2l1.5-.5L18 10a6 6 0 0 0-6-7Z"/></svg>',
  pole: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="5" width="8" height="14" rx="2"/><path d="M8 9l8-3M8 13l8-3M8 17l8-3M10 2h4M10 22h4"/></svg>',
  kid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5 21v-1a7 7 0 0 1 14 0v1"/></svg>',
};

// Services, prices and times from their Resurva booking page (ferns.resurva.com), Dec 2026.
const SERVICES = [
  { name: "Bespoke Haircut", icon: "scissors", time: "30 min", price: "$45", featured: true, badge: "Signature",
    desc: "A proper consultation, then scissor and clipper work tailored to you and your lifestyle, so it grows out well until your next visit. Finished with a straight razor outline, hot lather, hot towel and aftershave." },
  { name: "Two Bits", icon: "towel", time: "1 hr", price: "$85", badge: "The combo",
    desc: "Cut & shave or beard trim. A tailored haircut plus a hot towel straight razor shave or a deluxe beard trim." },
  { name: "Bucket List Shave", icon: "razor", time: "30 min", price: "$50",
    desc: "Multiple hot towels, shave cream, balm and hot lather to prep the skin, then two passes with the cutthroat razor. Finished with a cold towel and aftershave." },
  { name: "Ultimate Beard Trim", icon: "beard", time: "30 min", price: "$50",
    desc: "Consultation, trim and shape, then a full hot towel treatment with beard oil or balm. Neck and cheeks cleaned up with a straight razor, finished with a cold towel." },
  { name: "Bespoke Junior", icon: "kid", time: "30 min", price: "$40",
    desc: "An expertly crafted haircut for gentlemen under 12." },
  { name: "Basic Beard Trim", icon: "beard", time: "30 min", price: "$30",
    desc: "Groom and maintain your beard for a neat, well-kept look between full services." },
  { name: "Buzz Cut", icon: "clipper", time: "30 min", price: "$30",
    desc: "Clean, even and sharp, with a tidy neckline." },
];

const WORK = [
  { src: "assets/haircut-2.jpg", tag: "Slick back taper", tall: true },
  { src: "assets/haircut-1.jpg", tag: "Full beard sculpt" },
  { src: "assets/haircut-3.jpg", tag: "Taper + beard" },
  { src: "assets/haircut-6.jpg", tag: "Side part + beard", tall: true },
  { src: "assets/haircut-7.jpg", tag: "Textured scissor cut", tall: true },
  { src: "assets/haircut-5.jpg", tag: "First haircut", tall: true },
  { src: "assets/haircut-4.jpg", tag: "Pompadour" },
  { src: "assets/haircut-8.jpg", tag: "Classic taper" },
];

// Laid out at roughly the photos' native size (~225px) so they stay sharp.
const SHOP = [
  { src: "assets/indoor-view-7.jpg", alt: "Barber chair and tool chest" },
  { src: "assets/indoor-view3.jpg", alt: "Shears, combs and clippers laid out" },
  { src: "assets/indoor-view4.jpg", alt: "Victory Barber & Brand products" },
  { src: "assets/indoor-view6.jpg", alt: "Leather chair with a fresh hot towel" },
];

const PRODUCTS = [
  { src: "assets/product-1.jpg", alt: "Victory Wash hair and beard wash" },
  { src: "assets/product-2.jpg", alt: "Product shelf above the hot towel cabinet" },
  { src: "assets/logo-1.jpg", alt: "Support Your Local Barber cap" },
];

// Real Google review snippets (from the Google Business listing)
const REVIEWS = [
  "Fantastic work on the hair cut and very friendly service!",
  "Great people, skill set, conversation and always a great playlist.",
  "Everything is perfect, from booking to location to the haircut.",
];

// ---------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const STARS = "★★★★★";
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapsQuery)}`;

// --- Lightbox (native <dialog>: traps focus, Esc closes, restores focus) ---
const lb = $("lightbox");
let lbList = [];
let lbIndex = 0;
let lbReturnFocus = null;
function openLightbox(list, i) {
  lbList = list; lbIndex = i; lbReturnFocus = document.activeElement;
  showLb();
  if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
  document.body.classList.add("lb-open");
  $("lbClose").focus();
}
function showLb() {
  const item = lbList[lbIndex];
  $("lbImg").src = item.src;
  $("lbImg").alt = item.alt || item.tag || "Photo";
  $("lbCap").textContent = `${item.tag || item.alt || "Photo"} (${lbIndex + 1} of ${lbList.length})`;
}
function closeLightbox() { if (lb.open) lb.close(); else lb.removeAttribute("open"); }
lb.addEventListener("close", () => {
  document.body.classList.remove("lb-open");
  if (lbReturnFocus) lbReturnFocus.focus();
});
function stepLb(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; showLb(); }
$("lbClose").addEventListener("click", closeLightbox);
$("lbPrev").addEventListener("click", () => stepLb(-1));
$("lbNext").addEventListener("click", () => stepLb(1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
lb.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") { e.preventDefault(); stepLb(-1); }
  if (e.key === "ArrowRight") { e.preventDefault(); stepLb(1); }
});

function tiles(gridId, list, cls, labelFn) {
  $(gridId).innerHTML = list.map((p, i) => `
    <button class="${cls}${p.tall ? " tall" : ""} reveal" data-i="${i}" aria-label="${esc(labelFn(p))}">
      <img src="${esc(p.src)}" alt="${esc(p.alt || p.tag + " at Fern's Barbershop")}" loading="lazy">
      ${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}
    </button>`).join("");
  $(gridId).querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => openLightbox(list, +b.dataset.i)));
}

// --- Renderers ---
function renderServices() {
  $("servicesGrid").innerHTML = SERVICES.map((s) => `
    <article class="service-card reveal${s.featured ? " featured" : ""}">
      ${s.badge ? `<span class="badge">${esc(s.badge)}</span>` : ""}
      <div class="service-icon" aria-hidden="true">${ICONS[s.icon] || ""}</div>
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.desc)}</p>
      <div class="service-meta">
        <span class="service-time">${esc(s.time)}</span>
        <span class="service-price">${esc(s.price)}</span>
      </div>
    </article>`).join("");
}

function renderGalleries() {
  tiles("workGrid", WORK, "work-tile", (p) => `View photo: ${p.tag}`);
  tiles("shopGrid", SHOP, "shop-tile", (p) => `View photo: ${p.alt}`);
  tiles("productsGrid", PRODUCTS, "product-tile", (p) => `View photo: ${p.alt}`);
}

function renderReviews() {
  document.querySelectorAll("[data-rating]").forEach((el) => (el.textContent = CONFIG.googleRating));
  document.querySelectorAll("[data-count]").forEach((el) => (el.textContent = CONFIG.googleCount));
  $("reviewsGrid").innerHTML = REVIEWS.map((r) => `
    <figure class="review-card reveal">
      <div class="stars" aria-label="5 stars">${STARS}</div>
      <blockquote>${esc(r)}</blockquote>
      <figcaption>Google review</figcaption>
    </figure>`).join("");
  $("reviewsLink").href = mapsUrl;
}

function renderContact() {
  const today = new Date().getDay();
  $("hoursList").innerHTML = HOURS.map((h, i) => {
    const cls = [i === today ? "today" : "", h.time === "Closed" ? "closed" : ""].join(" ").trim();
    return `<li class="${cls}"><span>${esc(h.day)}${i === today ? " · Today" : ""}</span><span>${esc(h.time)}</span></li>`;
  }).join("");
  $("addressText").innerHTML = CONFIG.address.map(esc).join("<br>");
  $("mapsLink").href = mapsUrl;
  // Map only loads after consent (see consent.js) — we just tell it what to load.
  const mapEmbed = $("mapEmbed");
  mapEmbed.dataset.embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(CONFIG.mapsQuery)}&output=embed`;
  mapEmbed.dataset.fallbackHref = mapsUrl;

  const tel = `tel:${CONFIG.phone.replace(/[^\d+]/g, "")}`;
  $("phoneLink").textContent = CONFIG.phone;
  $("phoneLink").href = tel;
  $("callBtn").textContent = `Call ${CONFIG.phone}`;
  $("callBtn").href = tel;
  $("mbCall").href = tel;

  $("socialLinks").innerHTML = SOCIAL.map((s) =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} · ${esc(s.handle)}</a>`).join("");
  $("footerSocial").innerHTML = SOCIAL.map((s) =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join(" · ");
  $("igLink").href = SOCIAL[0].url;

  document.querySelectorAll(".book-link").forEach((a) => (a.href = CONFIG.bookingUrl));
  $("year").textContent = new Date().getFullYear();
  if (!CONFIG.demoMode) $("demoRibbon").remove();
}

// --- Links that open a new tab tell screen-reader users so ---
function markNewTabLinks(root = document) {
  root.querySelectorAll('a[target="_blank"]').forEach((a) => {
    if (a.querySelector(".sr-only")) return;
    const s = document.createElement("span");
    s.className = "sr-only";
    s.textContent = " (opens in a new tab)";
    a.appendChild(s);
  });
}

// --- Mobile nav ---
const navToggle = $("navToggle");
const navLinks = $("navLinks");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});
function closeNav(returnFocus) {
  if (!navLinks.classList.contains("open")) return;
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
  if (returnFocus) navToggle.focus();
}
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => closeNav(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeNav(true); });
document.addEventListener("click", (e) => {
  if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) closeNav(false);
});

// --- Reveal on scroll ---
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 60}ms`; io.observe(el); });
}

// --- Init ---
renderServices();
renderGalleries();
renderReviews();
renderContact();
markNewTabLinks();
initReveal();

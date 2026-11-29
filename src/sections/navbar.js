import { getBookingUrl } from "../utils/whatsapp.js";

const NAV_LINKS = [
  { label: "Home", href: "#top", active: true },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonial", href: "#testimonials" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" }
];

export function renderNavbar(config) {
  const bookingUrl = getBookingUrl(config);
  const pillsHtml = NAV_LINKS.map(
    (item) =>
      `<a class="nav-pill ${item.active ? "nav-pill--active" : ""}" href="${item.href}">${item.label}</a>`
  ).join("");

  const mobileLinksHtml = NAV_LINKS.map(
    (item) => `<li><a class="mobile-menu__link" href="${item.href}">${item.label}</a></li>`
  ).join("");

  return `
    <header class="dentora-nav" data-hero-navbar>
      <div class="dentora-nav__inner">
        <a class="dentora-nav__brand" href="#top" aria-label="${config.clinicName} home">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8.5 3.5C5.9 3.5 4 5.7 4 9c0 3 1.3 5.2 2.2 8.4.5 1.8 1.3 3.6 2.5 3.6 1.1 0 1.6-2.4 2.8-4.4.3-.5.9-.5 1.2 0 1.2 2 1.7 4.4 2.8 4.4 1.2 0 2-1.8 2.5-3.6.9-3.2 2.2-5.4 2.2-8.4 0-3.3-1.9-5.5-4.5-5.5-1.9 0-3.2 1-3.7 1s-1.8-1-3.5-1z"/>
          </svg>
          <span>${config.clinicName}</span>
        </a>

        <nav class="dentora-nav__pills" aria-label="Primary navigation">
          ${pillsHtml}
        </nav>

        <div class="dentora-nav__actions">
          <a
            class="dentora-nav__call"
            href="tel:${config.phone.replace(/\s+/g, "")}"
          >
            Call Us
          </a>
          <a
            class="dentora-nav__cta"
            href="${bookingUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Appointment
          </a>

          <button
            class="dentora-nav__hamburger"
            id="nav-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="mobile-menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>

    <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
      <ul class="mobile-menu__list">
        ${mobileLinksHtml}
      </ul>
      <a
        class="btn btn--primary btn--full"
        href="${bookingUrl}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Book Appointment on WhatsApp
      </a>
    </div>
  `;
}

export function initNavbar() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("mobile-menu");
  const navLinks = Array.from(document.querySelectorAll(".dentora-nav__pills .nav-pill"));

  // Sticky scrolled state
  const onScroll = () => {
    const scrolled = window.scrollY > 56;
    document.body.classList.toggle("is-scrolled", scrolled);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Lightweight scroll-spy for active nav pill
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? { link, el: document.getElementById(id) } : null;
    })
    .filter((item) => item?.el);

  if (sections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((l) => l.classList.remove("nav-pill--active"));
          const match = sections.find((s) => s.el === entry.target);
          match?.link.classList.add("nav-pill--active");
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s.el));
  }

  if (!toggle || !menu) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

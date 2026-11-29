import { getBookingUrl } from "../utils/whatsapp.js";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Doctor", href: "#doctor" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" }
];

export function renderNavbar(config) {
  const bookingUrl = getBookingUrl(config);
  const primaryLabel = config.cta?.primaryLabel || "Book on WhatsApp";
  const secondaryLabel = config.cta?.secondaryLabel || "Call Now";
  const telHref = `tel:${config.phone.replace(/\s+/g, "")}`;

  const pillsHtml = NAV_LINKS.map(
    (item) => `<a class="nav-pill" href="${item.href}">${item.label}</a>`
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
          <a class="dentora-nav__call" href="${telHref}" data-track="call_click" data-track-label="navbar">
            ${secondaryLabel}
          </a>
          <a
            class="dentora-nav__cta"
            href="${bookingUrl}"
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_click"
            data-track-label="navbar"
          >
            ${primaryLabel}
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

    <div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation" aria-hidden="true">
      <div style="display:flex;flex-direction:column;gap:16px;">
        <a
          class="btn btn--primary btn--full"
          href="${bookingUrl}"
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          data-track-label="mobile_menu_top"
        >
          ${primaryLabel}
        </a>
        <ul class="mobile-menu__list">
          ${mobileLinksHtml}
        </ul>
      </div>
      <a class="btn btn--secondary btn--full" href="${telHref}" data-track="call_click" data-track-label="mobile_menu">
        ${secondaryLabel}: ${config.phone}
      </a>
    </div>
  `;
}

export function initNavbar() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("mobile-menu");
  const navLinks = Array.from(document.querySelectorAll(".dentora-nav__pills .nav-pill"));

  const onScroll = () => {
    document.body.classList.toggle("is-scrolled", window.scrollY > 48);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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
          navLinks.forEach((l) => {
            l.classList.remove("nav-pill--active");
            l.removeAttribute("aria-current");
          });
          const match = sections.find((s) => s.el === entry.target);
          if (match) {
            match.link.classList.add("nav-pill--active");
            match.link.setAttribute("aria-current", "page");
          }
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
    if (open) {
      menu.querySelector("a, button")?.focus();
    } else {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  // Focus trap + Escape close
  document.addEventListener("keydown", (e) => {
    const isOpen = menu.classList.contains("is-open");
    if (!isOpen) return;
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "Tab") {
      const focusables = Array.from(menu.querySelectorAll("a, button"));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        toggle.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

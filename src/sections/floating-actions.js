import { getBookingUrl } from "../utils/whatsapp.js";

export function renderFloatingActions(config) {
  const bookingUrl = getBookingUrl(config);
  const primaryLabel = config.cta?.primaryLabel || "Book on WhatsApp";
  const secondaryLabel = config.cta?.secondaryLabel || "Call Now";
  const telHref = `tel:${config.phone.replace(/\s+/g, "")}`;

  return `
    <a
      class="floating-wa"
      href="${bookingUrl}"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="${primaryLabel}"
      data-track="whatsapp_click"
      data-track-label="floating_wa"
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 00-8.66 15l-1.2 4.38 4.49-1.18A10 10 0 1012 2zm5.66 14.12c-.24.67-1.4 1.28-1.94 1.36-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.63 2.04 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.16 1.37z"/>
      </svg>
    </a>

    <div class="mobile-sticky-bar" role="region" aria-label="Quick booking actions">
      <a
        class="btn btn--secondary btn--sm"
        href="${telHref}"
        data-track="call_click"
        data-track-label="sticky_bar"
      >
        ${secondaryLabel}
      </a>
      <a
        class="btn btn--primary btn--sm"
        href="${bookingUrl}"
        target="_blank"
        rel="noopener noreferrer"
        data-track="whatsapp_click"
        data-track-label="sticky_bar"
      >
        ${primaryLabel}
      </a>
    </div>
  `;
}

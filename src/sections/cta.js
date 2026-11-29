import { getBookingUrl } from "../utils/whatsapp.js";

export function renderCta(config) {
  const primaryLabel = config.cta?.primaryLabel || "Book on WhatsApp";
  const secondaryLabel = config.cta?.secondaryLabel || "Call Now";
  const telHref = `tel:${config.phone.replace(/\s+/g, "")}`;

  return `
    <section class="section" aria-label="Book an appointment">
      <div class="container">
        <div class="cta-band">
          <h2 class="cta-band__title" data-split="words">
            Ready for a Calm, Unhurried Visit?
          </h2>
          <p class="cta-band__text">
            Reserve your preferred slot at ${config.clinicName} in under a minute.
            ${config.ml?.ctaHint ? `<br /><span lang="ml">${config.ml.ctaHint}</span>` : ""}
          </p>
          <div class="cta-band__actions">
            <a
              class="btn btn--secondary"
              href="${getBookingUrl(config)}"
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp_click"
              data-track-label="cta_band"
            >
              ${primaryLabel}
            </a>
            <a
              class="btn btn--primary"
              href="${telHref}"
              data-track="call_click"
              data-track-label="cta_band"
            >
              ${secondaryLabel}: ${config.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

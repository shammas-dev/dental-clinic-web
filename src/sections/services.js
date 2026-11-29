import { getBookingUrl, getServiceUrl } from "../utils/whatsapp.js";

const SERVICE_ICONS = {
  whitening: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"/></svg>`,
  implant: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 6c0-2 2-3 5-3s5 1 5 3c0 2-1.5 3.5-1.5 5.5h-7C8.5 9.5 7 8 7 6z"/><path d="M9 12h6v9l-3 1.5L9 21v-9z"/></svg>`,
  rootcanal: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 3c-2.5 0-4 2-4 5 0 2.8 1.2 5 2 8 .5 2 1.2 4 2.2 4 1 0 1.4-2.5 2.5-4.5.6-1 2-.9 2.6 0 1.1 2 1.5 4.5 2.5 4.5 1 0 1.7-2 2.2-4 .8-3 2-5.2 2-8 0-3-1.5-5-4-5-1.8 0-3 1-4 1s-2.2-1-4-1z"/><path d="M12 7v7"/></svg>`,
  aligners: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="8" width="18" height="8" rx="4"/><path d="M8 8v8M12 8v8M16 8v8"/></svg>`,
  smile: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2.5 4 2.5 4-2.5 4-2.5"/></svg>`,
  kids: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21c4.5 0 8-3.4 8-8a8 8 0 10-16 0c0 4.6 3.5 8 8 8z"/><path d="M9 13s1.2 1.8 3 1.8 3-1.8 3-1.8"/></svg>`
};

export function renderServices(config) {
  const services = config.services || [];
  const primaryLabel = config.cta?.primaryLabel || "Book on WhatsApp";

  return `
    <section class="section section--surface" id="services">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Treatments</span>
          <h2 class="section-title" data-split="words">Modern Dental Services</h2>
          <p class="section-subtitle">
            Comfort-focused care planned around your needs, with clear pricing upfront.
          </p>
        </div>

        <div class="services-grid" data-reveal-stagger="0.06">
          ${services
            .map(
              (service) => `
                <article class="service-card" data-reveal="fade-up">
                  <div>
                    <div class="service-card__icon" aria-hidden="true">
                      ${SERVICE_ICONS[service.icon] || SERVICE_ICONS.smile}
                    </div>
                    <h3 class="service-card__title">${service.title}</h3>
                    <p class="service-card__desc">${service.description}</p>
                  </div>
                  <div class="service-card__footer">
                    <span class="service-card__price">${service.startingPrice || ""}</span>
                    <a
                      class="btn btn--secondary btn--sm"
                      href="${getServiceUrl(config, service.title)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="whatsapp_click"
                      data-track-label="service_${service.title}"
                    >
                      ${primaryLabel}
                    </a>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>

        <p class="section-soft-cta">
          Not sure which treatment fits? <a href="${getBookingUrl(config)}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="services_soft">Ask our clinic on WhatsApp</a>.
        </p>
      </div>
    </section>
  `;
}

import { getBookingUrl } from "../utils/whatsapp.js";

export function renderStats(config) {
  const stats = config.stats || [];
  const offer = config.offer || {};
  const primaryLabel = config.cta?.primaryLabel || "Book on WhatsApp";

  return `
    <section class="section" aria-label="Clinic highlights">
      <div class="container">
        <div class="stats-grid" data-reveal-stagger="0.06">
          ${stats
            .map(
              (stat) => `
                <article class="stat-card" data-reveal="fade-up">
                  <div
                    class="stat-card__value"
                    data-count-to="${stat.value}"
                    data-decimals="${stat.decimals || 0}"
                    data-suffix="${stat.suffix || ""}"
                  >
                    0${stat.suffix || ""}
                  </div>
                  <div class="stat-card__label">${stat.label}</div>
                </article>
              `
            )
            .join("")}
        </div>

        ${
          offer.enabled
            ? `<div class="offer-strip" data-reveal="fade-up">
                <div>
                  <span class="offer-strip__badge">${offer.badgeText}</span>
                  <h2 class="offer-strip__title">${offer.title}</h2>
                  <p class="offer-strip__desc">${offer.description}</p>
                </div>
                <a
                  class="btn btn--primary"
                  href="${getBookingUrl(config)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp_click"
                  data-track-label="offer_strip"
                >
                  ${primaryLabel}
                </a>
              </div>`
            : ""
        }
      </div>
    </section>
  `;
}

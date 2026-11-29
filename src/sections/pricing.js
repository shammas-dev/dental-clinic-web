import { getBookingUrl, getServiceUrl } from "../utils/whatsapp.js";

export function renderPricing(config) {
  const plans = config.pricing || [];
  const primaryLabel = config.cta?.primaryLabel || "Book on WhatsApp";

  return `
    <section class="section" id="pricing">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Transparent Care</span>
          <h2 class="section-title" data-split="words">Clear, Honest Pricing</h2>
          <p class="section-subtitle">${config.pricingNote || "Final cost after consultation"}</p>
        </div>

        <div class="pricing-grid" data-reveal-stagger="0.06">
          ${plans
            .map(
              (plan) => `
                <article
                  class="pricing-card ${plan.highlighted ? "pricing-card--highlighted" : ""}"
                  data-reveal="fade-up"
                >
                  <div>
                    ${plan.badge ? `<span class="pricing-card__badge">${plan.badge}</span>` : ""}
                    <h3 style="margin-top: 8px;">${plan.name}</h3>
                    <div class="pricing-card__price">${plan.price}</div>
                    <div style="font-size: 0.875rem; color: var(--ink-muted);">${plan.period}</div>
                    <p style="margin-top: 10px; color: var(--ink-muted); font-size: 0.94rem;">
                      ${plan.description}
                    </p>
                  </div>

                  <ul class="pricing-card__features">
                    ${plan.features
                      .map(
                        (feat) => `
                          <li>
                            <svg class="pricing-card__check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                              <path d="M20 6L9 17l-5-5"/>
                            </svg>
                            <span>${feat}</span>
                          </li>
                        `
                      )
                      .join("")}
                  </ul>

                  <a
                    class="btn ${plan.highlighted ? "btn--primary" : "btn--secondary"} btn--full"
                    href="${getServiceUrl(config, plan.name)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="whatsapp_click"
                    data-track-label="pricing_${plan.name}"
                  >
                    ${primaryLabel}
                  </a>
                </article>
              `
            )
            .join("")}
        </div>

        <p class="section-soft-cta">
          ${config.pricingNote || "Final cost after consultation"}. <a href="${getBookingUrl(config)}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="pricing_soft">Confirm your estimate on WhatsApp</a>.
        </p>
      </div>
    </section>
  `;
}

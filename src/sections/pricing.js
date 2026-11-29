import { getServiceUrl } from "../utils/whatsapp.js";

export function renderPricing(config) {
  const plans = config.pricing || [];
  return `
    <section class="section" id="pricing">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Transparent Care</span>
          <h2 class="section-title" data-split="words">Clear, Honest Pricing</h2>
          <p class="section-subtitle" data-reveal="fade-up">
            Illustrative starting packages. Exact treatment plans are shared after your exam.
          </p>
        </div>

        <div class="pricing-grid" data-reveal-stagger="0.1">
          ${plans
            .map(
              (plan) => `
                <article
                  class="pricing-card ${plan.highlighted ? "pricing-card--highlighted" : ""}"
                  data-reveal="fade-up"
                >
                  ${plan.badge ? `<span class="pricing-card__badge">${plan.badge}</span>` : ""}
                  <div>
                    <h3>${plan.name}</h3>
                    <div class="pricing-card__price">${plan.price}</div>
                    <div class="pricing-card__period">${plan.period}</div>
                    <p style="margin-top: 12px; color: var(--color-text-muted); font-size: 0.94rem;">
                      ${plan.description}
                    </p>
                  </div>

                  <ul class="pricing-card__features">
                    ${plan.features
                      .map(
                        (feat) => `
                          <li>
                            <svg class="pricing-card__check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                              <path d="M20 6L9 17l-5-5"/>
                            </svg>
                            <span>${feat}</span>
                          </li>
                        `
                      )
                      .join("")}
                  </ul>

                  <a
                    class="btn ${plan.highlighted ? "btn--primary" : "btn--secondary"} btn--full btn--shine"
                    href="${getServiceUrl(config, plan.name)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ${plan.ctaLabel || "Book on WhatsApp"}
                  </a>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

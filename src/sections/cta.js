import { getBookingUrl, getServiceUrl } from "../utils/whatsapp.js";

export function renderCta(config) {
  const insights = config.insights || [];
  const imgs = [config.images.patient, config.images.clinic, config.images.scan];
  const bookingUrl = getBookingUrl(config);

  return `
    <section class="section" id="insights" aria-label="Our insights">
      <div class="container">
        <div class="insights-header">
          <span class="feature-eyebrow">Our Insights</span>
          <h2 class="insights-header__title" data-split="words">
            ${config.insightsHeadline || "Advanced Dental Care Ensures Precision Comfort And Long Lasting Healthy Smiles."}
          </h2>
        </div>

        <div class="insights-grid" data-reveal-stagger="0.08">
          ${insights
            .map(
              (post, i) => `
                <article class="insight-card" data-reveal="fade-up">
                  <div class="insight-card__media">
                    <img
                      src="${imgs[i % imgs.length]}"
                      alt="${post.title}"
                      width="520"
                      height="340"
                      loading="lazy"
                    />
                    <span class="insight-card__tag">${post.tag}</span>
                  </div>

                  <div class="insight-card__meta">
                    <img
                      src="${config.images.doctor}"
                      alt="${post.author}"
                      width="32"
                      height="32"
                    />
                    <div>
                      <strong>${post.author}</strong>
                      <span>${post.readTime}</span>
                    </div>
                    <span class="insight-card__date">• ${post.date}</span>
                  </div>

                  <h3 class="insight-card__title">${post.title}</h3>

                  <a
                    class="insight-card__link"
                    href="${getServiceUrl(config, post.title)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ↳ Learn More
                  </a>
                </article>
              `
            )
            .join("")}
        </div>

        <div class="insights-cta-wrap">
          <a
            class="cyan-pill-cta cyan-pill-cta--shadow"
            href="${bookingUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Book Consultation</span>
            <span class="cyan-pill-cta__arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

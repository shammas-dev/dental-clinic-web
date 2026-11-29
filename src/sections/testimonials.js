import { initCarousel } from "../components/carousel.js";
import { getMotionPreferences } from "../animations/reduced-motion.js";
import { getBookingUrl } from "../utils/whatsapp.js";

export function renderTestimonials(config) {
  const items = config.testimonials || [];
  const trust = config.trust || {};

  return `
    <section class="section section--surface" id="testimonials">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Patient Feedback</span>
          <h2 class="section-title" data-split="words">Trusted Across ${config.city}</h2>
          ${
            trust.googleReviewsUrl
              ? `<p class="section-subtitle">
                  <a href="${trust.googleReviewsUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--accent); font-weight: 700; text-decoration: underline;">
                    Read all reviews on Google
                  </a>
                </p>`
              : ""
          }
        </div>

        <div class="carousel" id="testimonials-carousel" tabindex="0" aria-roledescription="carousel" aria-label="Patient testimonials">
          <div class="carousel__viewport" aria-live="off">
            <div class="carousel__track">
              ${items
                .map(
                  (item) => `
                    <article class="testimonial-slide">
                      <div>
                        <span style="color: #b45309;" aria-label="${item.rating} out of 5 stars">
                          ${"★".repeat(item.rating || 5)}
                        </span>
                        ${
                          item.source === "Sample"
                            ? `<span class="testimonial-slide__source">Sample review</span>`
                            : item.source
                              ? `<span class="testimonial-slide__source">${item.source}</span>`
                              : ""
                        }
                      </div>
                      <p class="testimonial-slide__quote">“${item.quote}”</p>
                      <div class="testimonial-slide__meta">
                        <strong>${item.name}</strong>
                        <span style="color: var(--ink-muted);">${item.treatment}</span>
                      </div>
                    </article>
                  `
                )
                .join("")}
            </div>
          </div>

          <div class="carousel__controls">
            <button class="carousel__btn" type="button" data-carousel-prev aria-label="Previous review">←</button>
            <button class="carousel__btn" type="button" data-carousel-toggle aria-pressed="false" aria-label="Pause or play reviews">Pause</button>
            <div class="carousel__dots" role="tablist" aria-label="Select review">
              ${items
                .map(
                  (_, i) => `
                    <button
                      class="carousel__dot"
                      type="button"
                      role="tab"
                      aria-label="Review ${i + 1}"
                      aria-selected="${i === 0 ? "true" : "false"}"
                    ></button>
                  `
                )
                .join("")}
            </div>
            <button class="carousel__btn" type="button" data-carousel-next aria-label="Next review">→</button>
          </div>
        </div>

        <p class="section-soft-cta">
          Have a question before visiting? <a href="${getBookingUrl(config)}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="reviews_soft">Message us on WhatsApp</a>.
        </p>
      </div>
    </section>
  `;
}

export function initTestimonials(config) {
  const prefs = getMotionPreferences(config);
  return initCarousel("#testimonials-carousel", { reducedMotion: prefs.reducedMotion });
}

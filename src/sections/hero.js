import { getBookingUrl } from "../utils/whatsapp.js";

function highlightHeadline(headline, word) {
  if (!word) return headline;
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return headline.replace(
    new RegExp(`(${escaped})`, "i"),
    `<span class="hero__highlight">$1</span>`
  );
}

export function renderHero(config) {
  const bookingUrl = getBookingUrl(config);
  const primaryLabel = config.cta?.primaryLabel || "Book on WhatsApp";
  const secondaryLabel = config.cta?.secondaryLabel || "Call Now";
  const telHref = `tel:${config.phone.replace(/\s+/g, "")}`;
  const trust = config.trust || {};
  const offer = config.offer || {};

  return `
    <section class="hero-outer" id="top" aria-label="Hero">
      <div class="hero-frame">
        <img
          class="hero-frame__bg"
          src="${config.images.hero}"
          srcset="${config.images.hero} 1400w"
          sizes="100vw"
          alt="${config.clinicName} modern dental care in ${config.city}"
          width="1400"
          height="788"
          fetchpriority="high"
          decoding="async"
        />
        <div class="hero-frame__scrim" aria-hidden="true"></div>

        <div class="hero-frame__inner">
          <div class="hero-frame__content" data-hero-exit>
            ${
              offer.enabled
                ? `<div class="hero-offer-badge">
                    <span class="hero-offer-badge__dot" aria-hidden="true"></span>
                    <span>${offer.badgeText}: ${offer.title}</span>
                  </div>`
                : ""
            }

            <h1 class="hero-frame__title" data-hero-headline>
              ${highlightHeadline(config.heroHeadline, config.heroHighlightWord)}
            </h1>

            <p class="hero-frame__sub" data-hero-subheadline>
              ${config.heroSubheadline}
            </p>

            ${
              config.ml?.heroSubheadline
                ? `<p class="hero-frame__ml" lang="ml">${config.ml.heroSubheadline}</p>`
                : ""
            }

            <div class="hero-frame__actions" data-hero-ctas>
              <a
                class="hero-pill-cta"
                href="${bookingUrl}"
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_click"
                data-track-label="hero"
              >
                <span>${primaryLabel}</span>
                <span class="hero-pill-cta__arrow" aria-hidden="true">→</span>
              </a>
              <a
                class="hero-pill-call"
                href="${telHref}"
                data-track="call_click"
                data-track-label="hero"
              >
                <span>${secondaryLabel}</span>
              </a>
            </div>

            <div class="hero-trust-row" data-hero-chips>
              <span>★ ${trust.googleRating || "4.9"} (${trust.googleReviewCount || "120"}+ Reviews)</span>
              <span>• ${trust.licenseText || "Registered Clinic"} (${trust.registrationNumber || ""})</span>
            </div>
          </div>

          <div class="hero-frame__bottom-bar">
            <span>${config.doctorName} • ${config.city}</span>
            <span>${config.workingHours}</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initHero() {
  return {
    getScene: () => null
  };
}

import { getBookingUrl, getServiceUrl } from "../utils/whatsapp.js";

export function renderHero(config) {
  const bookingUrl = getBookingUrl(config);
  const pills = config.heroServicePills || [];
  const processSteps = config.process || [];

  const words = (config.heroHeadline || "").trim().split(/\s+/);
  const splitIdx =
    words.length >= 4
      ? 2
      : words.length === 3 && words[0].includes("-")
        ? 1
        : Math.ceil(words.length / 2);
  const line1 = words.slice(0, splitIdx).join(" ");
  const line2 = words.slice(splitIdx).join(" ");

  return `
    <section class="hero-outer" id="top" aria-label="Hero">
      <div class="hero-frame">
        <img
          class="hero-frame__bg"
          src="${config.images.hero}"
          alt="${config.clinicName} modern dental care"
          width="1400"
          height="788"
          fetchpriority="high"
          decoding="async"
        />
        <div class="hero-frame__scrim" aria-hidden="true"></div>

        <div class="hero-frame__inner">
          <div class="hero-frame__main" data-hero-exit>
            <div class="hero-frame__left">
              <h1 class="hero-frame__title" data-hero-headline>
                <span class="hero-frame__line">${line1}</span>
                <span class="hero-frame__line hero-frame__line--indent">${line2}</span>
              </h1>

              <p class="hero-frame__sub" data-hero-subheadline>
                ${config.heroSubheadline}
              </p>

              <div class="hero-frame__actions" data-hero-ctas>
                <a
                  class="hero-pill-cta"
                  href="${bookingUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book Appointment</span>
                  <span class="hero-pill-cta__arrow" aria-hidden="true">→</span>
                </a>
                <a
                  class="hero-pill-call"
                  href="tel:${config.phone.replace(/\s+/g, "")}"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                  <span>Call ${config.phone}</span>
                </a>
              </div>
            </div>

            <div class="hero-frame__right" data-hero-visual>
              <div class="hero-service-pills" aria-label="Treatments">
                ${pills
                  .map(
                    (label, idx) => `
                      <a
                        class="glass-pill ${idx === 0 ? "glass-pill--active" : ""}"
                        href="${getServiceUrl(config, label)}"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ${label}
                      </a>
                    `
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <div class="hero-frame__bottom-bar">
            <span>${config.doctorName} • ${config.city}</span>
            <span>${config.workingHours}</span>
            <a href="#about">Explore Clinic ↓</a>
          </div>
        </div>
      </div>

      ${
        processSteps.length
          ? `<div class="subhero-strip" aria-label="Treatment stages">
              <div class="subhero-strip__track" aria-hidden="true">
                <div class="subhero-strip__bar" data-subhero-bar></div>
              </div>
              <div class="subhero-strip__grid">
                ${processSteps
                  .map(
                    (step) => `
                      <div class="subhero-strip__item">
                        <span class="subhero-strip__title">${step.title}</span>
                      </div>
                    `
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
    </section>
  `;
}

export function initHero() {
  return {};
}

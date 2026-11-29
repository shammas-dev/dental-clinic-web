import { getBookingUrl } from "../utils/whatsapp.js";

export function renderServices(config) {
  const ft = config.featureTreatment || {};
  const bookingUrl = getBookingUrl(config);
  const totalTicks = 24;
  const filledTicks = Math.round(((ft.progressPercent || 60) / 100) * totalTicks);

  return `
    <section class="section" id="services">
      <div class="container feature-treatment">
        <div class="feature-treatment__left">
          <span class="feature-eyebrow">${ft.eyebrow || "Feature Treatment"}</span>
          <h2 class="section-title" data-split="words">
            ${ft.title || "Advanced Dental Care for a Healthier Smile"}
          </h2>
          <p class="feature-treatment__sub" data-reveal="fade-up">
            ${ft.subtitle || ""}
          </p>

          <div class="consult-card" data-reveal="fade-up">
            <div class="consult-card__video">
              <img
                class="consult-card__doctor"
                src="${config.images.doctor}"
                alt="${config.doctorName}"
                width="360"
                height="440"
                loading="lazy"
              />
              <img
                class="consult-card__pip"
                src="${config.images.patient}"
                alt="Patient consultation view"
                width="100"
                height="100"
                loading="lazy"
              />
              <div class="consult-card__controls" aria-hidden="true">
                <span class="call-btn">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
                </span>
                <span class="call-btn">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="14" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3z"/></svg>
                </span>
                <span class="call-btn call-btn--end">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3"/></svg>
                </span>
              </div>
            </div>

            <div class="consult-card__info">
              <h3 class="consult-card__name">${config.doctorName}</h3>
              <p class="consult-card__role">${config.doctorQualifications}</p>
              <div class="consult-card__rating">
                <span style="color:#f59e0b">★</span>
                <strong>${ft.doctorRating || "4.9"}</strong>
                <span>[${ft.doctorReviews || "45+ reviews"}]</span>
              </div>
              <p class="consult-card__note">${ft.doctorNote || ""}</p>
              <a
                class="cyan-pill-cta"
                href="${bookingUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Book Appointment</span>
                <span class="cyan-pill-cta__arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <div class="feature-treatment__right" data-reveal="fade-up">
          <div class="operatory-card">
            <img
              class="operatory-card__img"
              src="${config.images.clinic}"
              alt="${config.clinicName} modern dental operatory"
              width="720"
              height="820"
              loading="lazy"
            />
            <div class="operatory-metrics">
              <div class="operatory-metrics__top">
                <div>
                  <div class="operatory-metrics__kicker">Recommended Checkups per Year</div>
                  <div class="operatory-metrics__val">
                    <strong>${ft.visitsPerYear || "2"}</strong> <span>Visits</span>
                  </div>
                </div>
                <div>
                  <div class="operatory-metrics__kicker">Average Treatment Time</div>
                  <div class="operatory-metrics__val">
                    <strong>${ft.avgTimeMins || "40"}</strong> <span>Mins</span>
                  </div>
                </div>
              </div>

              <div class="operatory-metrics__progress-head">
                <span>Today's Appointment Progress</span>
                <strong>${ft.progressPercent || 60}%</strong>
              </div>

              <div class="progress-ticks" data-progress-ticks="${filledTicks}" aria-hidden="true">
                ${Array.from({ length: totalTicks })
                  .map(
                    (_, i) =>
                      `<span class="progress-tick ${i < filledTicks ? "is-filled" : ""}"></span>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

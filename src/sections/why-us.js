import { getBookingUrl } from "../utils/whatsapp.js";

export function renderWhyUs(config) {
  const b = config.bento || {};
  const bookingUrl = getBookingUrl(config);

  return `
    <section class="section" id="why-us">
      <div class="container">
        <div class="bento-header">
          <h2 class="section-title bento-header__title" data-split="words">
            ${b.title || `Why Choose ${config.clinicName}?`}
          </h2>
          <div class="bento-arrows">
            <button class="circle-arrow" type="button" id="bento-prev" aria-label="Scroll cards left">←</button>
            <button class="circle-arrow circle-arrow--active" type="button" id="bento-next" aria-label="Scroll cards right">→</button>
          </div>
        </div>

        <div class="bento-track" id="bento-track" data-reveal-stagger="0.06">
          <article class="bento-card bento-card--scan" data-reveal="fade-up">
            <h3 class="bento-card__title">${b.scanTitle || "Complete Oral Diagnostics"}</h3>
            <div class="bento-card__scan-img">
              <img
                src="${config.images.scan}"
                alt="Digital 3D dental scan"
                width="480"
                height="360"
                loading="lazy"
              />
            </div>
          </article>

          <article class="bento-card bento-card--teal" data-reveal="fade-up">
            <div class="bento-rewards-top">
              <div class="avatar-stack" aria-hidden="true">
                <img src="${config.images.doctor}" alt="" width="36" height="36" />
                <img src="${config.images.patient}" alt="" width="36" height="36" />
              </div>
              <span>${b.rewardsCount || "3.5K+ join the smiles"}</span>
            </div>

            <a
              class="bento-card__pill-btn"
              href="${bookingUrl}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${b.rewardsBadge || "Rewards"}
            </a>

            <p class="bento-card__desc--light">
              ${b.rewardsText || ""}
            </p>
          </article>

          <article class="bento-card bento-card--photo" data-reveal="fade-up">
            <img
              src="${config.images.patient}"
              alt="Smiling patient in dental clinic"
              width="600"
              height="480"
              loading="lazy"
            />
          </article>

          <article class="bento-card bento-card--chart" data-reveal="fade-up">
            <div>
              <div class="bento-chart__kpi">${b.chartMetric || "98%"}</div>
              <div class="bento-chart__label">${b.chartLabel || "Reliable Oral Health Diagnostics"}</div>
            </div>
            <div class="bento-bars" data-bento-bars aria-hidden="true">
              <div class="bento-bar-col">
                <div class="bento-bar" style="--h: 52%"></div>
                <span>Mar</span>
              </div>
              <div class="bento-bar-col">
                <div class="bento-bar bento-bar--bright" style="--h: 92%"></div>
                <span>Apr</span>
              </div>
              <div class="bento-bar-col">
                <div class="bento-bar" style="--h: 72%"></div>
                <span>May</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}

export function initWhyUs() {
  const track = document.getElementById("bento-track");
  const prev = document.getElementById("bento-prev");
  const next = document.getElementById("bento-next");
  if (!track) return;

  prev?.addEventListener("click", () => {
    track.scrollBy({ left: -320, behavior: "smooth" });
  });
  next?.addEventListener("click", () => {
    track.scrollBy({ left: 320, behavior: "smooth" });
  });
}

import { initCompareSlider } from "../components/compare-slider.js";

export function renderBeforeAfter(config) {
  const ba = config.beforeAfter || {};
  return `
    <section class="section section--surface" id="results">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">${ba.eyebrow || "Results"}</span>
          <h2 class="section-title" data-split="words">${ba.title || "Before & After"}</h2>
          <p class="section-subtitle">${ba.subtitle || ""}</p>
        </div>

        <div class="compare-wrap" data-reveal="fade-up">
          <div class="compare-slider" id="compare-slider">
            <img
              class="compare-slider__img"
              src="${config.images.after}"
              alt="${ba.afterLabel || "After"} dental treatment result"
              width="1000"
              height="625"
              loading="lazy"
              decoding="async"
            />
            <div class="compare-slider__before">
              <img
                class="compare-slider__img"
                src="${config.images.before}"
                alt="${ba.beforeLabel || "Before"} dental treatment view"
                width="1000"
                height="625"
                loading="lazy"
                decoding="async"
              />
            </div>
            <span class="compare-slider__label compare-slider__label--before">${ba.beforeLabel || "Before"}</span>
            <span class="compare-slider__label compare-slider__label--after">${ba.afterLabel || "After"}</span>
            <div class="compare-slider__divider" aria-hidden="true"></div>
            <button
              class="compare-slider__handle"
              type="button"
              role="slider"
              aria-label="Before and after comparison slider"
              aria-valuemin="5"
              aria-valuemax="95"
              aria-valuenow="50"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M9 18l-6-6 6-6M15 6l6 6-6 6"/>
              </svg>
            </button>
          </div>
          <p class="compare-caption">${ba.caption || "Results vary. Photos shared with patient consent."}</p>
        </div>
      </div>
    </section>
  `;
}

export function initBeforeAfter() {
  return initCompareSlider("#compare-slider");
}

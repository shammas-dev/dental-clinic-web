export function renderTestimonials(config) {
  const items = config.testimonials || [];
  const first = items[0] || {};
  const second = items[1] || first;

  return `
    <section class="section" id="testimonials" aria-label="Patient testimonials">
      <div class="container testimonial-showcase">
        <div class="testimonial-showcase__left">
          <span class="feature-eyebrow">Testimonial</span>
          <div class="testimonial-showcase__avatar">
            <img
              id="testi-avatar"
              src="${config.images.doctor}"
              alt="${first.name || "Patient"}"
              width="140"
              height="140"
              loading="lazy"
            />
          </div>
          <div class="testimonial-showcase__author" id="testi-name">${first.name || ""}</div>
          <div class="testimonial-showcase__role" id="testi-role">${first.role || ""}</div>
        </div>

        <div class="testimonial-showcase__center">
          <span class="testimonial-showcase__quote-mark" aria-hidden="true">“”</span>
          <blockquote
            class="testimonial-showcase__quote"
            id="testi-quote"
            data-word-reveal
          >
            ${first.quote || ""}
          </blockquote>
        </div>

        <div class="testimonial-showcase__right">
          <div class="testimonial-showcase__next-preview">
            <img
              id="testi-next-avatar"
              src="${config.images.patient}"
              alt="${second.name || "Next patient"}"
              width="120"
              height="120"
              loading="lazy"
            />
          </div>
          <div class="bento-arrows">
            <button class="circle-arrow" type="button" id="testi-prev" aria-label="Previous testimonial">←</button>
            <button class="circle-arrow circle-arrow--active" type="button" id="testi-next" aria-label="Next testimonial">→</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initTestimonials(config) {
  const items = config?.testimonials || [];
  if (items.length <= 1) return;

  const quoteEl = document.getElementById("testi-quote");
  const nameEl = document.getElementById("testi-name");
  const roleEl = document.getElementById("testi-role");
  const prevBtn = document.getElementById("testi-prev");
  const nextBtn = document.getElementById("testi-next");

  let index = 0;

  function show(nextIdx) {
    index = (nextIdx + items.length) % items.length;
    const item = items[index];
    if (quoteEl) {
      quoteEl.innerHTML = item.quote;
    }
    if (nameEl) nameEl.textContent = item.name;
    if (roleEl) roleEl.textContent = item.role;
  }

  prevBtn?.addEventListener("click", () => show(index - 1));
  nextBtn?.addEventListener("click", () => show(index + 1));
}

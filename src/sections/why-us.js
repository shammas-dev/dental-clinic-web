export function renderWhyUs(config) {
  const items = config.whyUs || [];
  return `
    <section class="section" id="why-us">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Why Patients Choose Us</span>
          <h2 class="section-title" data-split="words">Safe, Clear & Unhurried Care</h2>
        </div>

        <div class="why-grid" data-reveal-stagger="0.06">
          ${items
            .map(
              (item, idx) => `
                <article class="why-card" data-reveal="fade-up">
                  <span class="why-card__num" aria-hidden="true">0${idx + 1}</span>
                  <h3 class="why-card__title">${item.title}</h3>
                  <p class="why-card__desc">${item.description}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

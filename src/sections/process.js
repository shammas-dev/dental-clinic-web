export function renderProcess(config) {
  const steps = config.process || [];
  return `
    <section class="section" id="process">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Your Visit, Step by Step</span>
          <h2 class="section-title" data-split="words">How Treatment Works</h2>
          <p class="section-subtitle" data-reveal="fade-up">
            A clear, unhurried 4-step journey from your first consultation to follow-up.
          </p>
        </div>

        <div class="process-timeline" data-process-timeline>
          <div class="process-timeline__track" aria-hidden="true">
            <div class="process-timeline__fill" data-process-line></div>
          </div>

          ${steps
            .map(
              (item) => `
                <article class="process-step" data-process-step>
                  <span class="process-step__circle" aria-hidden="true"></span>
                  <div>
                    <div class="process-step__num">STEP ${item.step}</div>
                    <h3 class="process-step__title">${item.title}</h3>
                    <p class="process-step__desc">${item.description}</p>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

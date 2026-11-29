export function renderProcess(config) {
  const steps = config.process || [];
  return `
    <section class="section" id="process">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Step by Step</span>
          <h2 class="section-title" data-split="words">How Your Visit Works</h2>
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
                  <div class="process-step__num">STEP ${item.step}</div>
                  <h3>${item.title}</h3>
                  <p style="color: var(--ink-muted); margin-top: 4px;">${item.description}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

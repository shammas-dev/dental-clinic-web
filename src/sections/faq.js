import { initAccordion } from "../components/accordion.js";

export function renderFaq(config) {
  const faqs = config.faqs || [];
  return `
    <section class="section" id="faq">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Common Questions</span>
          <h2 class="section-title" data-split="words">Frequently Asked Questions</h2>
        </div>

        <div class="faq-list" id="faq-accordion" data-reveal-stagger="0.06">
          ${faqs
            .map(
              (item, idx) => `
                <article class="faq-item" data-reveal="fade-up">
                  <h3>
                    <button
                      class="faq-item__trigger"
                      type="button"
                      aria-expanded="false"
                      aria-controls="faq-panel-${idx}"
                    >
                      <span>${item.question}</span>
                      <svg class="faq-item__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                        <path d="M12 5v14M5 12h14"/>
                      </svg>
                    </button>
                  </h3>
                  <div class="faq-item__panel" id="faq-panel-${idx}">
                    <div class="faq-item__body">
                      <p class="faq-item__answer">${item.answer}</p>
                    </div>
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

export function initFaq() {
  initAccordion("#faq-accordion");
}

import { initAccordion } from "../components/accordion.js";
import { getBookingUrl } from "../utils/whatsapp.js";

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
                      <span aria-hidden="true">+</span>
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

        <p class="section-soft-cta">
          Still have questions? <a href="${getBookingUrl(config)}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="faq_soft">Chat with our team on WhatsApp</a>.
        </p>
      </div>
    </section>
  `;
}

export function initFaq() {
  initAccordion("#faq-accordion");
}

import { getBookingUrl } from "../utils/whatsapp.js";

export function renderDoctor(config) {
  const trust = config.trust || {};
  const creds = config.doctorCredentials || [];
  const langs = (config.doctorLanguages || []).join(", ");
  const primaryLabel = config.cta?.primaryLabel || "Book on WhatsApp";

  return `
    <section class="section section--surface" id="doctor">
      <div class="container doctor-grid">
        <div data-reveal="fade-up">
          <span class="eyebrow">Meet Your Dentist</span>
          <h2 class="section-title" data-split="words">${config.doctorName}</h2>
          <p class="doctor__quals">${config.doctorQualifications}</p>
          <p style="color: var(--ink-muted);">${config.doctorBio}</p>

          ${
            creds.length
              ? `<ul class="doctor__creds">
                  ${creds.map((c) => `<li>• ${c}</li>`).join("")}
                </ul>`
              : ""
          }

          <p class="doctor__meta">
            ${trust.councilName ? `${trust.councilName} Reg. No: <strong>${trust.registrationNumber}</strong>` : ""}
            ${langs ? `<br />Languages spoken: <strong>${langs}</strong>` : ""}
          </p>

          <blockquote class="doctor__quote">“${config.doctorQuote}”</blockquote>

          <a
            class="btn btn--primary"
            href="${getBookingUrl(config)}"
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_click"
            data-track-label="doctor"
          >
            ${primaryLabel}
          </a>
        </div>

        <div class="doctor__media" data-reveal="fade-up">
          <img
            src="${config.images.doctor}"
            srcset="${config.images.doctor} 800w"
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="${config.doctorName}, ${config.doctorQualifications}"
            width="800"
            height="1000"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  `;
}

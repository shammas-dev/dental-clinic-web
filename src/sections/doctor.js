import { getBookingUrl } from "../utils/whatsapp.js";

export function renderDoctor(config) {
  return `
    <section class="section section--surface" id="doctor">
      <div class="container doctor-grid">
        <div data-reveal="fade-left">
          <span class="eyebrow">Meet Your Dentist</span>
          <h2 class="section-title" data-split="words">${config.doctorName}</h2>
          <p class="doctor__quals">${config.doctorQualifications}</p>
          <p class="doctor__bio">${config.doctorBio}</p>
          <blockquote class="doctor__quote">
            “${config.doctorQuote}”
          </blockquote>
          <a
            class="btn btn--primary btn--shine"
            href="${getBookingUrl(config)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Consult with ${config.doctorName}
          </a>
        </div>

        <div class="doctor__media media-frame" data-reveal="fade-right">
          <img
            src="${config.images.doctor}"
            alt="${config.doctorName}, ${config.doctorQualifications}"
            width="800"
            height="1000"
            loading="lazy"
            data-reveal="zoom-out"
          />
        </div>
      </div>
    </section>
  `;
}

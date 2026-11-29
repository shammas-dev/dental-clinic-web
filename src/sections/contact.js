import { getFormBookingUrl } from "../utils/whatsapp.js";

export function renderContact(config) {
  const services = config.services || [];
  return `
    <section class="section section--surface" id="contact">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Visit or Message Us</span>
          <h2 class="section-title" data-split="words">Book Your Appointment</h2>
          <p class="section-subtitle" data-reveal="fade-up">
            Fill in your details below and we will open WhatsApp with your prefilled request.
          </p>
        </div>

        <div class="contact-grid">
          <div class="contact-card" data-reveal="fade-up">
            <form id="booking-form" class="form-grid" novalidate>
              <div class="form-field">
                <label for="bf-name">Full Name *</label>
                <input id="bf-name" name="name" type="text" required placeholder="Your name" />
                <div class="form-error" data-error-for="name"></div>
              </div>

              <div class="form-field">
                <label for="bf-phone">Phone Number *</label>
                <input id="bf-phone" name="phone" type="tel" required placeholder="+91 98765 43210" />
                <div class="form-error" data-error-for="phone"></div>
              </div>

              <div class="form-field">
                <label for="bf-service">Treatment / Service</label>
                <select id="bf-service" name="service">
                  <option value="">General Consultation</option>
                  ${services.map((s) => `<option value="${s.title}">${s.title}</option>`).join("")}
                </select>
              </div>

              <div class="form-field">
                <label for="bf-date">Preferred Date</label>
                <input id="bf-date" name="date" type="date" />
              </div>

              <div class="form-field">
                <label for="bf-message">Message (Optional)</label>
                <textarea id="bf-message" name="message" rows="3" placeholder="Any tooth sensitivity, timing preference, or questions"></textarea>
              </div>

              <button class="btn btn--primary btn--full btn--shine" type="submit">
                Send Request via WhatsApp
              </button>
            </form>
          </div>

          <div data-reveal="fade-up" data-reveal-delay="0.1">
            <div class="contact-info-list">
              <div class="contact-info-item">
                <div class="contact-info-item__label">Address</div>
                <div>${config.address}</div>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-item__label">Phone</div>
                <a href="tel:${config.phone.replace(/\s+/g, "")}">${config.phone}</a>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-item__label">Clinic Hours</div>
                <div>${config.workingHours}</div>
              </div>
            </div>

            <iframe
              class="contact-map"
              title="Map showing ${config.clinicName}"
              src="${config.googleMapsEmbedUrl}"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initContact(config) {
  const form = document.getElementById("booking-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const date = String(data.get("date") || "").trim();
    const message = String(data.get("message") || "").trim();

    const nameErr = form.querySelector('[data-error-for="name"]');
    const phoneErr = form.querySelector('[data-error-for="phone"]');
    if (nameErr) nameErr.textContent = "";
    if (phoneErr) phoneErr.textContent = "";

    let valid = true;
    if (name.length < 2) {
      if (nameErr) nameErr.textContent = "Please enter your name.";
      valid = false;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      if (phoneErr) phoneErr.textContent = "Please enter a valid phone number.";
      valid = false;
    }

    if (!valid) return;

    const url = getFormBookingUrl(config, { name, phone, service, date, message });
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

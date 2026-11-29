import { getFormBookingUrl } from "../utils/whatsapp.js";
import { trackEvent } from "../utils/track.js";

export function renderContact(config) {
  const services = config.services || [];
  const info = config.contact || {};
  const primaryLabel = config.cta?.primaryLabel || "Book on WhatsApp";
  const secondaryLabel = config.cta?.secondaryLabel || "Call Now";
  const telHref = `tel:${config.phone.replace(/\s+/g, "")}`;
  const lazyMap = config.map?.lazyEmbed !== false;

  return `
    <section class="section section--surface" id="contact">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Visit or Message Us</span>
          <h2 class="section-title" data-split="words">Book Your Appointment</h2>
          <p class="section-subtitle">
            Share your name, phone, and preferred treatment—we will open WhatsApp with your details ready.
          </p>
        </div>

        <div class="contact-grid">
          <div class="contact-card" data-reveal="fade-up">
            <form id="booking-form" class="form-grid" novalidate>
              <div class="form-field">
                <label for="bf-name">Full Name *</label>
                <input
                  id="bf-name"
                  name="name"
                  type="text"
                  required
                  autocomplete="name"
                  aria-describedby="err-name"
                  placeholder="Your full name"
                />
                <div class="form-error" id="err-name" data-error-for="name"></div>
              </div>

              <div class="form-field">
                <label for="bf-phone">10-Digit Mobile Number *</label>
                <input
                  id="bf-phone"
                  name="phone"
                  type="tel"
                  inputmode="tel"
                  autocomplete="tel"
                  required
                  aria-describedby="err-phone"
                  placeholder="98765 43210"
                />
                <div class="form-error" id="err-phone" data-error-for="phone"></div>
              </div>

              <div class="form-field">
                <label for="bf-service">Service Needed *</label>
                <select id="bf-service" name="service" required aria-describedby="err-service">
                  <option value="">Select a service</option>
                  <option value="General Checkup">General Checkup</option>
                  ${services.map((s) => `<option value="${s.title}">${s.title}</option>`).join("")}
                </select>
                <div class="form-error" id="err-service" data-error-for="service"></div>
              </div>

              <div class="form-field">
                <label for="bf-date">Preferred Date (Optional)</label>
                <input id="bf-date" name="date" type="date" />
              </div>

              <div class="form-field">
                <label for="bf-message">Notes (Optional)</label>
                <textarea id="bf-message" name="message" rows="3" placeholder="Preferred morning/evening slot or questions"></textarea>
              </div>

              <button class="btn btn--primary btn--full" type="submit">
                ${primaryLabel}
              </button>

              <p style="font-size: 0.9rem; color: var(--ink-muted); text-align: center;">
                Prefer a phone call? <a href="${telHref}" style="color: var(--accent); font-weight: 700;" data-track="call_click" data-track-label="contact_fallback">${secondaryLabel}: ${config.phone}</a>
              </p>
            </form>

            <div id="form-thank-you" class="form-success" role="status" hidden>
              <p><strong>Thank you!</strong> Your appointment message is ready on WhatsApp.</p>
              <p style="margin-top: 8px;">
                <a
                  id="wa-fallback-link"
                  class="btn btn--primary"
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp didn't open? Tap here
                </a>
              </p>
            </div>
          </div>

          <div data-reveal="fade-up">
            <div class="contact-info-list">
              <div class="contact-info-item">
                <div class="contact-info-item__label">Address & Landmark</div>
                <div>${config.address}</div>
                ${info.landmark ? `<div style="font-size:0.88rem;color:var(--ink-muted);margin-top:4px;">Landmark: ${info.landmark}</div>` : ""}
              </div>
              <div class="contact-info-item">
                <div class="contact-info-item__label">Phone</div>
                <a href="${telHref}" data-track="call_click" data-track-label="contact_info">${config.phone}</a>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-item__label">Hours, Parking & Walk-Ins</div>
                <div>${info.workingHours || config.workingHours}</div>
                ${info.parkingInfo ? `<div style="font-size:0.88rem;color:var(--ink-muted);margin-top:4px;">${info.parkingInfo}</div>` : ""}
                ${info.walkInPolicy ? `<div style="font-size:0.88rem;color:var(--ink-muted);margin-top:2px;">${info.walkInPolicy}</div>` : ""}
              </div>
            </div>

            ${
              lazyMap
                ? `<div class="map-lazy-card" id="map-lazy-card">
                    <strong>Clinic Location Map (${config.city})</strong>
                    <div style="display:flex;flex-wrap:wrap;gap:10px;">
                      <a
                        class="btn btn--secondary btn--sm"
                        href="${config.googleMapsDirectUrl || config.googleMapsEmbedUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open in Google Maps
                      </a>
                      <button class="btn btn--primary btn--sm" type="button" id="load-map-btn">
                        Load Interactive Map
                      </button>
                    </div>
                  </div>`
                : `<iframe
                    class="contact-map"
                    title="Map showing ${config.clinicName}"
                    src="${config.googleMapsEmbedUrl}"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                  ></iframe>`
            }
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initContact(config) {
  const form = document.getElementById("booking-form");
  const thankYou = document.getElementById("form-thank-you");
  const fallbackLink = document.getElementById("wa-fallback-link");

  // Scroll focused inputs into view above mobile keyboard
  form?.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("focus", () => {
      setTimeout(() => {
        field.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 250);
    });
  });

  // Lazy-load Google Maps iframe on tap
  const mapBtn = document.getElementById("load-map-btn");
  const mapCard = document.getElementById("map-lazy-card");
  if (mapBtn && mapCard) {
    mapBtn.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.className = "contact-map";
      iframe.title = `Map showing ${config.clinicName}`;
      iframe.src = config.googleMapsEmbedUrl;
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      mapCard.replaceWith(iframe);
    });
  }

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phoneRaw = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const date = String(data.get("date") || "").trim();
    const message = String(data.get("message") || "").trim();

    const nameInput = form.querySelector("#bf-name");
    const phoneInput = form.querySelector("#bf-phone");
    const serviceInput = form.querySelector("#bf-service");

    const nameErr = form.querySelector('[data-error-for="name"]');
    const phoneErr = form.querySelector('[data-error-for="phone"]');
    const serviceErr = form.querySelector('[data-error-for="service"]');

    [nameErr, phoneErr, serviceErr].forEach((el) => {
      if (el) el.textContent = "";
    });
    [nameInput, phoneInput, serviceInput].forEach((el) => {
      el?.setAttribute("aria-invalid", "false");
    });

    let valid = true;

    if (name.length < 2) {
      if (nameErr) nameErr.textContent = "Please enter your full name.";
      nameInput?.setAttribute("aria-invalid", "true");
      valid = false;
    }

    // Validate 10-digit Indian mobile number (with optional +91 / 0 prefix)
    const digits = phoneRaw.replace(/\D/g, "").replace(/^(91|0)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      if (phoneErr) phoneErr.textContent = "Enter a valid 10-digit Indian mobile number.";
      phoneInput?.setAttribute("aria-invalid", "true");
      valid = false;
    }

    if (!service) {
      if (serviceErr) serviceErr.textContent = "Please select a service.";
      serviceInput?.setAttribute("aria-invalid", "true");
      valid = false;
    }

    if (!valid) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    const url = getFormBookingUrl(config, {
      name,
      phone: digits,
      service,
      date,
      message
    });

    trackEvent("form_submit", { service });
    if (fallbackLink) fallbackLink.href = url;
    if (thankYou) thankYou.hidden = false;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

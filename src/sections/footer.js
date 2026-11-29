import { buildWhatsAppUrl } from "../utils/whatsapp.js";

export function renderFooter(config) {
  const year = new Date().getFullYear();

  return `
    <footer class="dentora-footer">
      <div class="container">
        <div class="dentora-footer__top">
          <div>
            <h2 class="dentora-footer__headline">
              Your Smile Matters<br />Connect With Us Today
            </h2>
            <p class="dentora-footer__sub">${config.address}</p>
          </div>

          <div class="dentora-footer__subscribe">
            <p class="dentora-footer__sub-label">
              Enter your phone or email to request a callback or appointment slot on WhatsApp.
            </p>
            <form class="subscribe-pill" id="footer-quick-form">
              <input
                type="text"
                name="contact"
                placeholder="Your Phone or Email"
                aria-label="Your Phone or Email"
                required
              />
              <button type="submit">Book Now</button>
            </form>
          </div>
        </div>

        <div class="dentora-footer__cols">
          <div>
            <div class="dentora-footer__col-title">COMPANY</div>
            <ul class="dentora-footer__list">
              <li><a href="#top">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#why-us">Why Us</a></li>
            </ul>
          </div>

          <div>
            <div class="dentora-footer__col-title">RESOURCES</div>
            <ul class="dentora-footer__list">
              <li><a href="#results">Before & After</a></li>
              <li><a href="#insights">Insights</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <div class="dentora-footer__col-title">CLINIC HOURS</div>
            <ul class="dentora-footer__list">
              <li><span>${config.workingHours}</span></li>
              <li><a href="tel:${config.phone.replace(/\s+/g, "")}">${config.phone}</a></li>
              <li><span>${config.city}</span></li>
            </ul>
          </div>

          <div>
            <div class="dentora-footer__col-title">WE'D LOVE TO HELP YOU WITH EASE</div>
            <a class="dentora-footer__email" href="mailto:${config.email}">
              ${config.email}
            </a>
            <div class="dentora-footer__col-title" style="margin-top: 18px;">Follow Us</div>
            <div class="social-pills">
              <a
                class="social-pill"
                href="${config.instagramUrl || "#"}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                class="social-pill"
                href="tel:${config.phone.replace(/\s+/g, "")}"
                aria-label="Call clinic"
              >
                ☎
              </a>
            </div>
          </div>
        </div>

        <div class="dentora-footer__watermark" aria-hidden="true">
          ${config.clinicName}
        </div>

        <div class="dentora-footer__bottom">
          <span>© ${year} ${config.clinicName}. All rights reserved.</span>
          <span>${config.city}</span>
        </div>
      </div>
    </footer>
  `;
}

export function initFooter(config) {
  const form = document.getElementById("footer-quick-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = String(new FormData(form).get("contact") || "").trim();
    if (!val) return;
    const url = buildWhatsAppUrl(
      config,
      `Hi {clinicName}, please reach out to me at: ${val}`
    );
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

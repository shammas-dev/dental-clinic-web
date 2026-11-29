export function renderFooter(config) {
  const year = new Date().getFullYear();
  const telHref = `tel:${config.phone.replace(/\s+/g, "")}`;

  return `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div>
            <strong style="color: #ffffff; font-family: var(--font-heading); font-size: 1.15rem;">
              ${config.clinicName}
            </strong>
            <p style="margin-top: 8px; max-width: 38ch; font-size: 0.92rem;">
              ${config.address}
            </p>
            <p style="margin-top: 6px; font-size: 0.92rem;">
              <a href="${telHref}" data-track="call_click" data-track-label="footer">${config.phone}</a>
            </p>
          </div>

          <nav class="footer__links" aria-label="Footer navigation">
            <a href="#services">Services</a>
            <a href="#why-us">Why Us</a>
            <a href="#doctor">Doctor</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            ${
              config.instagramUrl
                ? `<a href="${config.instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram</a>`
                : ""
            }
          </nav>
        </div>

        <div class="footer__bottom">
          <span>© ${year} ${config.clinicName}. All rights reserved.</span>
          ${
            config.isDemo
              ? `<span class="footer__demo-note">This is a demo website preview. Not the final site.</span>`
              : ""
          }
        </div>

        ${
          config.disclaimer
            ? `<p class="footer__disclaimer">${config.disclaimer}</p>`
            : ""
        }
      </div>
    </footer>
  `;
}

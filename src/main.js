import "./styles/theme.css";
import "./styles/base.css";
import "./styles/components.css";

import siteConfig from "./config/site.config.js";
import { injectSeo } from "./utils/seo.js";

import { renderPreloader, runPreloader } from "./components/preloader.js";
import { renderDemoBadge } from "./components/demo-badge.js";
import { renderNavbar, initNavbar } from "./sections/navbar.js";
import { renderHero, initHero } from "./sections/hero.js";
import { renderStats } from "./sections/stats.js";
import { renderServices } from "./sections/services.js";
import { renderWhyUs, initWhyUs } from "./sections/why-us.js";
import { renderBeforeAfter, initBeforeAfter } from "./sections/before-after.js";
import { renderTestimonials, initTestimonials } from "./sections/testimonials.js";
import { renderCta } from "./sections/cta.js";
import { renderContact, initContact } from "./sections/contact.js";
import { renderFooter, initFooter } from "./sections/footer.js";
import { renderFloatingActions } from "./sections/floating-actions.js";

import { initAnimations } from "./animations/index.js";

function applyTheme(theme = {}) {
  const root = document.documentElement;
  const map = {
    primary: "--accent",
    accent: "--accent-light",
    background: "--bg",
    surface: "--surface",
    textDark: "--ink",
    textMuted: "--ink-muted"
  };

  Object.entries(map).forEach(([key, cssVar]) => {
    if (theme[key]) {
      root.style.setProperty(cssVar, theme[key]);
    }
  });
}

function mountApp() {
  applyTheme(siteConfig.theme);
  injectSeo(siteConfig);

  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
    <div class="scroll-progress" aria-hidden="true"></div>
    ${renderPreloader(siteConfig)}
    ${renderDemoBadge(siteConfig)}
    ${renderNavbar(siteConfig)}
    <main id="main-content">
      ${renderHero(siteConfig)}
      ${renderStats(siteConfig)}
      ${renderServices(siteConfig)}
      ${renderWhyUs(siteConfig)}
      ${renderTestimonials(siteConfig)}
      ${renderBeforeAfter(siteConfig)}
      ${renderCta(siteConfig)}
      ${renderContact(siteConfig)}
    </main>
    ${renderFooter(siteConfig)}
    ${renderFloatingActions(siteConfig)}
  `;

  initNavbar();
  initHero(siteConfig);
  initWhyUs();
  initTestimonials(siteConfig);
  const compareController = initBeforeAfter();
  initContact(siteConfig);
  initFooter(siteConfig);

  const animController = initAnimations(siteConfig, {
    compareController
  });

  runPreloader(() => {
    animController.playHeroIntro();
  });
}

mountApp();

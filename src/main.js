import "./styles/theme.css";
import "./styles/base.css";
import "./styles/components.css";

import siteConfig from "./config/site.config.js";
import { injectSeo } from "./utils/seo.js";
import { initAnalytics, bindTrackingDelegation } from "./utils/track.js";
import { getMotionPreferences } from "./animations/reduced-motion.js";

import { renderPreloader, runPreloader } from "./components/preloader.js";
import { renderDemoBadge } from "./components/demo-badge.js";
import { renderNavbar, initNavbar } from "./sections/navbar.js";
import { renderHero, initHero } from "./sections/hero.js";
import { renderStats } from "./sections/stats.js";
import { renderServices } from "./sections/services.js";
import { renderWhyUs } from "./sections/why-us.js";
import { renderBeforeAfter, initBeforeAfter } from "./sections/before-after.js";
import { renderProcess } from "./sections/process.js";
import { renderDoctor } from "./sections/doctor.js";
import { renderPricing } from "./sections/pricing.js";
import { renderTestimonials, initTestimonials } from "./sections/testimonials.js";
import { renderFaq, initFaq } from "./sections/faq.js";
import { renderCta } from "./sections/cta.js";
import { renderContact, initContact } from "./sections/contact.js";
import { renderFooter } from "./sections/footer.js";
import { renderFloatingActions } from "./sections/floating-actions.js";

import { initAnimations } from "./animations/index.js";

function applyTheme(theme = {}) {
  const root = document.documentElement;
  const map = {
    primary: "--accent",
    accent: "--mint",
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
  initAnalytics(siteConfig);
  bindTrackingDelegation();

  const prefs = getMotionPreferences(siteConfig);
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
      ${renderBeforeAfter(siteConfig)}
      ${renderProcess(siteConfig)}
      ${renderDoctor(siteConfig)}
      ${renderPricing(siteConfig)}
      ${renderTestimonials(siteConfig)}
      ${renderFaq(siteConfig)}
      ${renderCta(siteConfig)}
      ${renderContact(siteConfig)}
    </main>
    ${renderFooter(siteConfig)}
    ${renderFloatingActions(siteConfig)}
  `;

  initNavbar();
  const heroController = initHero(siteConfig, {
    allow3D: Boolean(siteConfig.animation?.enable3D && !prefs.reducedMotion && !prefs.liteMode)
  });
  const compareController = initBeforeAfter();
  initTestimonials(siteConfig);
  initFaq();
  initContact(siteConfig);

  const animController = initAnimations(siteConfig, {
    getToothScene: heroController.getScene,
    compareController
  });

  runPreloader(siteConfig, () => {
    animController.playHeroIntro();
  });
}

mountApp();

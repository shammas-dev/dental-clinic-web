import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { getMotionPreferences, watchReducedMotion } from "./reduced-motion.js";
import { setupHeroIntro } from "./hero-intro.js";
import { setupReveals } from "./reveal.js";
import { setupScrollEffects } from "./scroll-effects.js";

gsap.registerPlugin(ScrollTrigger);

let activeCleanup = null;

/**
 * Initialize Lenis smooth scroll + GSAP ScrollTrigger + all page animations.
 * Cleans up previous instances automatically if re-initialized.
 */
export function initAnimations(config, context = {}) {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  const prefs = getMotionPreferences(config);
  document.documentElement.classList.toggle("reduced-motion", prefs.reducedMotion);

  let lenis = null;
  let tickerFn = null;
  let anchorCleanup = null;

  if (prefs.allowSmoothScroll) {
    lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1.0
    });

    lenis.on("scroll", ScrollTrigger.update);
    tickerFn = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // Smoothly scroll anchor links via Lenis with sticky-navbar offset
    const onAnchorClick = (e) => {
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -88, duration: 0.9 });
    };
    document.addEventListener("click", onAnchorClick);
    anchorCleanup = () => document.removeEventListener("click", onAnchorClick);
  }

  const heroIntro = setupHeroIntro(config, prefs, context);
  const cleanupReveals = setupReveals(prefs);
  const cleanupScrollEffects = setupScrollEffects(prefs, context);

  // Refresh ScrollTrigger after fonts, images, and debounced resize
  let resizeTimer = null;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 180);
  };
  window.addEventListener("resize", onResize);
  window.addEventListener("orientationchange", onResize);
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  document.fonts?.ready?.then(() => ScrollTrigger.refresh());

  const unwatchMotion = watchReducedMotion(() => {
    initAnimations(config, context);
  });

  const destroy = () => {
    heroIntro.destroy();
    cleanupReveals();
    cleanupScrollEffects();
    unwatchMotion();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("orientationchange", onResize);
    clearTimeout(resizeTimer);

    if (anchorCleanup) anchorCleanup();
    if (tickerFn) gsap.ticker.remove(tickerFn);
    if (lenis) lenis.destroy();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };

  activeCleanup = destroy;

  return {
    playHeroIntro: () => heroIntro.play(),
    refresh: () => ScrollTrigger.refresh(),
    destroy
  };
}

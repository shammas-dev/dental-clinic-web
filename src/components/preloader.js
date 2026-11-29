import gsap from "gsap";
import { prefersReducedMotion } from "../animations/reduced-motion.js";

export function renderPreloader(config) {
  return `
    <div class="preloader" id="preloader" aria-hidden="true">
      <div class="preloader__brand">${config.clinicName}</div>
      <div class="preloader__track">
        <div class="preloader__bar" id="preloader-bar"></div>
      </div>
    </div>
  `;
}

export function runPreloader(onComplete) {
  const preloader = document.getElementById("preloader");
  const bar = document.getElementById("preloader-bar");

  if (!preloader) {
    onComplete?.();
    return;
  }

  if (prefersReducedMotion()) {
    preloader.remove();
    onComplete?.();
    return;
  }

  const fontsReady = document.fonts?.ready || Promise.resolve();
  const minDelay = new Promise((res) => setTimeout(res, 350));

  if (bar) {
    gsap.to(bar, { scaleX: 0.72, duration: 0.35, ease: "power2.out" });
  }

  Promise.all([fontsReady, minDelay]).then(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        preloader.remove();
        onComplete?.();
      }
    });

    if (bar) {
      tl.to(bar, { scaleX: 1, duration: 0.25, ease: "power2.out" });
    }
    tl.to(preloader, {
      yPercent: -100,
      opacity: 0,
      duration: 0.55,
      ease: "power3.inOut"
    });
  });
}

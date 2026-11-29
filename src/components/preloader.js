import gsap from "gsap";
import { getMotionPreferences } from "../animations/reduced-motion.js";

const SESSION_KEY = "clinic_preloader_seen";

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

export function runPreloader(config, onComplete) {
  const preloader = document.getElementById("preloader");
  const bar = document.getElementById("preloader-bar");
  const prefs = getMotionPreferences(config);

  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    alreadySeen = false;
  }

  if (!preloader || alreadySeen || prefs.reducedMotion || prefs.liteMode || prefs.intensity === "off") {
    preloader?.remove();
    onComplete?.();
    return;
  }

  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Ignore storage errors
  }

  // Hard 1.2s cap total
  const maxTimeout = setTimeout(() => {
    preloader.remove();
    onComplete?.();
  }, 1200);

  const fontsReady = document.fonts?.ready || Promise.resolve();
  const minWait = new Promise((r) => setTimeout(r, 250));

  if (bar) {
    gsap.to(bar, { scaleX: 0.75, duration: 0.25, ease: "power2.out" });
  }

  Promise.race([Promise.all([fontsReady, minWait]), new Promise((r) => setTimeout(r, 700))]).then(
    () => {
      gsap
        .timeline({
          onComplete: () => {
            clearTimeout(maxTimeout);
            preloader.remove();
            onComplete?.();
          }
        })
        .to(bar, { scaleX: 1, duration: 0.18, ease: "power2.out" })
        .to(preloader, { yPercent: -100, opacity: 0, duration: 0.32, ease: "power3.inOut" });
    }
  );
}

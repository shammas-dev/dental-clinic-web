/**
 * Shared reduced-motion, touch-device, intensity, and low-end device detection.
 */

export function prefersReducedMotion() {
  return Boolean(
    window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function isLowEndDevice() {
  const cores = navigator.hardwareConcurrency || 8;
  const memory = navigator.deviceMemory || 8;
  return cores <= 4 || memory <= 4;
}

export function isTouchDevice() {
  return Boolean(
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches
  );
}

export function getMotionPreferences(config = {}) {
  const anim = config.animation || {};
  const reducedMotion = prefersReducedMotion();
  const intensity = reducedMotion ? "off" : anim.intensity || "subtle";

  let liteMode = false;
  if (anim.liteMode === true) {
    liteMode = true;
  } else if (anim.liteMode === "auto" || anim.liteMode === undefined) {
    liteMode = isLowEndDevice();
  }

  const isMobile = window.innerWidth < 768;
  const allowBlur = Boolean(
    anim.enableBlur !== false &&
      !reducedMotion &&
      !liteMode &&
      intensity !== "off"
  );
  const maxBlur = isMobile ? 8 : intensity === "full" ? 14 : 8;

  return {
    reducedMotion,
    liteMode,
    intensity,
    allowBlur,
    maxBlur,
    // Default Lenis smooth scroll to OFF on touch devices
    allowSmoothScroll: Boolean(
      anim.enableSmoothScroll !== false &&
        !reducedMotion &&
        !isTouchDevice() &&
        intensity !== "off"
    )
  };
}

export function watchReducedMotion(onChange) {
  if (!window.matchMedia) return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  const handler = (e) => onChange(e.matches);
  mql.addEventListener("change", handler);
  return () => mql.removeEventListener("change", handler);
}

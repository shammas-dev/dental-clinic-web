/**
 * Shared reduced-motion & low-end device detection helper.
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

export function getMotionPreferences(config = {}) {
  const anim = config.animation || {};
  const reducedMotion = prefersReducedMotion();

  let liteMode = false;
  if (anim.liteMode === true) {
    liteMode = true;
  } else if (anim.liteMode === "auto" || anim.liteMode === undefined) {
    liteMode = isLowEndDevice();
  }

  const isMobile = window.innerWidth < 768;
  const allowBlur = Boolean(anim.enableBlur !== false && !reducedMotion && !liteMode);
  const maxBlur = isMobile ? 8 : 16;

  return {
    reducedMotion,
    liteMode,
    allowBlur,
    maxBlur,
    allowSmoothScroll: Boolean(anim.enableSmoothScroll !== false && !reducedMotion)
  };
}

export function watchReducedMotion(onChange) {
  if (!window.matchMedia) return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  const handler = (e) => onChange(e.matches);
  mql.addEventListener("change", handler);
  return () => mql.removeEventListener("change", handler);
}

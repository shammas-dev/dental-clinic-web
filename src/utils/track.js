/**
 * Lightweight click & conversion tracking helper.
 * Pushes events to window.dataLayer and Plausible/GA if configured.
 * Safe no-op if analytics is not configured.
 */

export function initAnalytics(config) {
  const { plausibleDomain, gaMeasurementId } = config?.analytics || {};

  if (plausibleDomain && !document.querySelector('script[data-plausible]')) {
    const s = document.createElement("script");
    s.defer = true;
    s.dataset.domain = plausibleDomain;
    s.dataset.plausible = "true";
    s.src = "https://plausible.io/js/script.js";
    document.head.appendChild(s);
  }

  if (gaMeasurementId && !document.querySelector('script[data-ga]')) {
    const s = document.createElement("script");
    s.async = true;
    s.dataset.ga = "true";
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`;
    document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaMeasurementId);
  }
}

export function trackEvent(eventName, payload = {}) {
  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...payload });
    }
    if (typeof window.plausible === "function") {
      window.plausible(eventName, { props: payload });
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    }
  } catch {
    // No-op on blocked trackers
  }
}

export function bindTrackingDelegation() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest?.("a[data-track]");
    if (!link) return;
    trackEvent(link.dataset.track, {
      label: link.dataset.trackLabel || link.textContent.trim()
    });
  });
}

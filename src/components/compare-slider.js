export function initCompareSlider(selector) {
  const el = document.querySelector(selector);
  if (!el) return null;

  const handle = el.querySelector(".compare-slider__handle");
  let dragging = false;
  let currentPos = 50;

  function setPosition(percent) {
    currentPos = Math.max(5, Math.min(95, percent));
    el.style.setProperty("--pos", `${currentPos}%`);
    handle?.setAttribute("aria-valuenow", String(Math.round(currentPos)));
  }

  function updateFromClientX(clientX) {
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(pct);
  }

  el.addEventListener("pointerdown", (e) => {
    dragging = true;
    el.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  });

  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  el.addEventListener("pointerup", () => {
    dragging = false;
  });

  el.addEventListener("pointercancel", () => {
    dragging = false;
  });

  handle?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition(currentPos - 5);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition(currentPos + 5);
    }
  });

  setPosition(50);

  return {
    el,
    setPosition
  };
}

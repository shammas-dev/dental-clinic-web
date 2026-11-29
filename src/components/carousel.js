export function initCarousel(
  rootSelector,
  { autoplayMs = 5000, reducedMotion = false } = {}
) {
  const root = document.querySelector(rootSelector);
  if (!root) return () => {};

  const track = root.querySelector(".carousel__track");
  const viewport = root.querySelector(".carousel__viewport");
  const slides = Array.from(root.querySelectorAll(".testimonial-slide"));
  const dots = Array.from(root.querySelectorAll(".carousel__dot"));
  const prevBtn = root.querySelector("[data-carousel-prev]");
  const nextBtn = root.querySelector("[data-carousel-next]");
  const toggleBtn = root.querySelector("[data-carousel-toggle]");

  if (!track || slides.length <= 1) return () => {};

  let index = 0;
  let timer = null;
  let isPlaying = !reducedMotion;
  let userInteracted = false;
  let touchStartX = 0;

  function syncToggleUI() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute("aria-pressed", String(!isPlaying));
    toggleBtn.textContent = isPlaying ? "Pause" : "Play";
    viewport?.setAttribute("aria-live", isPlaying ? "off" : "polite");
  }

  function goTo(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => {
      dot.setAttribute("aria-selected", String(i === index));
    });
  }

  function stopAutoplay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    isPlaying = false;
    syncToggleUI();
  }

  function startAutoplay() {
    if (reducedMotion || userInteracted || document.hidden) return;
    if (timer) clearInterval(timer);
    isPlaying = true;
    syncToggleUI();
    timer = setInterval(() => {
      if (!document.hidden) goTo(index + 1);
    }, autoplayMs);
  }

  const onUserControl = (fn) => {
    userInteracted = true;
    stopAutoplay();
    fn();
  };

  prevBtn?.addEventListener("click", () => onUserControl(() => goTo(index - 1)));
  nextBtn?.addEventListener("click", () => onUserControl(() => goTo(index + 1)));
  dots.forEach((dot, i) => dot.addEventListener("click", () => onUserControl(() => goTo(i))));

  toggleBtn?.addEventListener("click", () => {
    if (isPlaying) {
      userInteracted = true;
      stopAutoplay();
    } else {
      userInteracted = false;
      startAutoplay();
    }
  });

  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") onUserControl(() => goTo(index - 1));
    if (e.key === "ArrowRight") onUserControl(() => goTo(index + 1));
  });

  root.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
      userInteracted = true;
      stopAutoplay();
    },
    { passive: true }
  );

  root.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) goTo(dx < 0 ? index + 1 : index - 1);
    },
    { passive: true }
  );

  const onVisibility = () => {
    if (document.hidden) {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    } else if (isPlaying && !userInteracted && !reducedMotion) {
      startAutoplay();
    }
  };
  document.addEventListener("visibilitychange", onVisibility);

  syncToggleUI();
  if (!reducedMotion) startAutoplay();

  return () => {
    if (timer) clearInterval(timer);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}

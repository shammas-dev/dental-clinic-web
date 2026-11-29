import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitText } from "./split-text.js";

/**
 * Tier 1 Hero intro timeline + rotating word (pauses when tab hidden, disabled on reduced motion).
 */
export function setupHeroIntro(config, prefs, { getToothScene } = {}) {
  const headline = document.querySelector("[data-hero-headline]");
  const subheadline = document.querySelector("[data-hero-subheadline]");
  const ctas = document.querySelectorAll("[data-hero-ctas] > *");
  const chips = document.querySelectorAll("[data-hero-chips] > *");
  const visual = document.querySelector("[data-hero-visual]");
  const navbar = document.querySelector("[data-hero-navbar]");
  const heroExitWrap = document.querySelector("[data-hero-exit]");
  const heroSection = document.querySelector(".hero-frame");

  let rotatingInterval = null;
  let exitTrigger = null;
  const splits = [];

  if (prefs.reducedMotion || prefs.intensity === "off") {
    return {
      play: () => {},
      destroy: () => {}
    };
  }

  const isFull = prefs.intensity === "full";
  const blurPx = (px) =>
    prefs.allowBlur ? `blur(${Math.min(px, prefs.maxBlur)}px)` : "none";

  const headlineSplit = headline ? splitText(headline, { type: "words" }) : null;
  const subSplit = subheadline ? splitText(subheadline, { type: "lines" }) : null;
  if (headlineSplit) splits.push(headlineSplit);
  if (subSplit) splits.push(subSplit);

  if (headlineSplit?.words.length) {
    gsap.set(headlineSplit.words, {
      yPercent: isFull ? 105 : 65,
      opacity: 0,
      filter: blurPx(isFull ? 12 : 6),
      willChange: "transform, opacity, filter"
    });
  }
  if (subSplit?.lines.length) {
    gsap.set(subSplit.lines, {
      y: 16,
      opacity: 0,
      willChange: "transform, opacity"
    });
  }
  if (ctas.length) {
    gsap.set(ctas, {
      y: 12,
      opacity: 0,
      willChange: "transform, opacity"
    });
  }
  if (chips.length) {
    gsap.set(chips, { y: 10, opacity: 0 });
  }
  if (visual) {
    gsap.set(visual, { scale: 0.94, opacity: 0 });
  }
  if (navbar) {
    gsap.set(navbar, { y: -10, opacity: 0 });
  }

  const master = gsap.timeline({ paused: true });

  if (headlineSplit?.words.length) {
    master.to(headlineSplit.words, {
      yPercent: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.75,
      stagger: 0.06,
      ease: "power3.out",
      clearProps: "filter,willChange,transform"
    });
  }

  if (visual) {
    master.to(
      visual,
      { scale: 1, opacity: 1, duration: 0.75, ease: "power3.out", clearProps: "transform" },
      0.05
    );
  }

  if (subSplit?.lines.length) {
    master.to(
      subSplit.lines,
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out", clearProps: "willChange,transform" },
      "-=0.45"
    );
  }

  if (ctas.length) {
    master.to(
      ctas,
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out", clearProps: "willChange,transform" },
      "-=0.35"
    );
  }

  if (chips.length) {
    master.to(
      chips,
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: "power2.out" },
      "-=0.25"
    );
  }

  if (navbar) {
    master.to(
      navbar,
      { y: 0, opacity: 1, duration: 0.45, ease: "power2.out", clearProps: "transform" },
      "-=0.25"
    );
  }

  // Rotating word (paused when tab is hidden)
  const rotatingWords = Array.from(document.querySelectorAll(".hero__rotating-word"));
  let activeIdx = 0;
  if (rotatingWords.length > 1) {
    gsap.set(rotatingWords, { yPercent: 40, opacity: 0 });
    gsap.set(rotatingWords[0], { yPercent: 0, opacity: 1 });

    rotatingInterval = setInterval(() => {
      if (document.hidden) return;
      const prev = rotatingWords[activeIdx];
      activeIdx = (activeIdx + 1) % rotatingWords.length;
      const next = rotatingWords[activeIdx];

      gsap.to(prev, { yPercent: -40, opacity: 0, duration: 0.35, ease: "power2.in" });
      gsap.fromTo(
        next,
        { yPercent: 40, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
      );
    }, 2600);
  }

  if (heroSection && heroExitWrap) {
    exitTrigger = ScrollTrigger.create({
      trigger: heroSection,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        getToothScene?.()?.setScrollProgress?.(p);
        gsap.set(heroExitWrap, {
          opacity: 1 - p * 0.7,
          y: -30 * p
        });
      }
    });
  }

  return {
    play: () => master.play(0),
    destroy: () => {
      master.kill();
      exitTrigger?.kill();
      if (rotatingInterval) clearInterval(rotatingInterval);
      splits.forEach((s) => s.revert());
    }
  };
}

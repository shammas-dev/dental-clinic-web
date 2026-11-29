import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitText } from "./split-text.js";

/**
 * Clean, cohesive hero intro timeline + rotating word crossfade + gentle scroll exit.
 */
export function setupHeroIntro(config, prefs) {
  const headline = document.querySelector("[data-hero-headline]");
  const subheadline = document.querySelector("[data-hero-subheadline]");
  const ctas = document.querySelectorAll("[data-hero-ctas] > *");
  const chips = document.querySelectorAll("[data-hero-chips] > *");
  const visual = document.querySelector("[data-hero-visual]");
  const navbar = document.querySelector("[data-hero-navbar]");
  const heroExitWrap = document.querySelector("[data-hero-exit]");
  const heroSection = document.querySelector(".hero");

  let rotatingInterval = null;
  let exitTrigger = null;
  const splits = [];

  if (prefs.reducedMotion) {
    return {
      play: () => {},
      destroy: () => {}
    };
  }

  const blurPx = (px) =>
    prefs.allowBlur ? `blur(${Math.min(px, prefs.maxBlur)}px)` : "none";

  const headlineSplit = headline ? splitText(headline, { type: "words" }) : null;
  const subSplit = subheadline ? splitText(subheadline, { type: "lines" }) : null;
  if (headlineSplit) splits.push(headlineSplit);
  if (subSplit) splits.push(subSplit);

  if (headlineSplit?.words.length) {
    gsap.set(headlineSplit.words, {
      yPercent: 105,
      opacity: 0,
      filter: blurPx(8),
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
      y: 14,
      opacity: 0,
      willChange: "transform, opacity"
    });
  }
  if (chips.length) {
    gsap.set(chips, {
      y: 12,
      opacity: 0,
      willChange: "transform, opacity"
    });
  }
  if (visual) {
    gsap.set(visual, {
      y: 22,
      scale: 0.96,
      opacity: 0,
      willChange: "transform, opacity"
    });
  }
  if (navbar) {
    gsap.set(navbar, { y: -12, opacity: 0 });
  }

  const master = gsap.timeline({ paused: true });

  if (navbar) {
    master.to(navbar, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power3.out",
      clearProps: "transform"
    });
  }

  if (headlineSplit?.words.length) {
    master.to(
      headlineSplit.words,
      {
        yPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.9,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "filter,willChange,transform"
      },
      0.08
    );
  }

  if (visual) {
    master.to(
      visual,
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.95,
        ease: "power3.out",
        clearProps: "willChange,transform"
      },
      0.12
    );
  }

  if (subSplit?.lines.length) {
    master.to(
      subSplit.lines,
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "willChange,transform"
      },
      "-=0.55"
    );
  }

  if (ctas.length) {
    master.to(
      ctas,
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "willChange,transform"
      },
      "-=0.45"
    );
  }

  if (chips.length) {
    master.to(
      chips,
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "willChange,transform"
      },
      "-=0.3"
    );
  }

  // Clean rotating word crossfade every 2.8s
  const rotatingWords = Array.from(document.querySelectorAll(".hero__rotating-word"));
  if (rotatingWords.length > 1) {
    let activeIdx = 0;
    gsap.set(rotatingWords, { yPercent: 40, opacity: 0 });
    gsap.set(rotatingWords[0], { yPercent: 0, opacity: 1 });

    rotatingInterval = setInterval(() => {
      const prev = rotatingWords[activeIdx];
      activeIdx = (activeIdx + 1) % rotatingWords.length;
      const next = rotatingWords[activeIdx];

      gsap.to(prev, {
        yPercent: -40,
        opacity: 0,
        duration: 0.4,
        ease: "power2.in"
      });
      gsap.fromTo(
        next,
        { yPercent: 40, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.48,
          ease: "power3.out"
        }
      );
    }, 2800);
  }

  // Subtle scroll-linked hero fade
  if (heroSection && heroExitWrap) {
    exitTrigger = ScrollTrigger.create({
      trigger: heroSection,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        gsap.set(heroExitWrap, {
          opacity: 1 - p * 0.75,
          y: -36 * p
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

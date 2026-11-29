import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateCountUp } from "../components/count-up.js";

/**
 * Scroll-driven effects: progress bar, stats count-up, process timeline (Tier 1),
 * and before/after single sweep hint.
 */
export function setupScrollEffects(prefs, { compareController } = {}) {
  const triggers = [];

  const progressBar = document.querySelector(".scroll-progress");
  if (progressBar) {
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => gsap.set(progressBar, { scaleX: self.progress })
    });
    triggers.push(st);
  }

  document.querySelectorAll("[data-count-to]").forEach((el) => {
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () =>
        animateCountUp(el, {
          duration: prefs.reducedMotion || prefs.intensity === "off" ? 0.01 : 1.2
        })
    });
    triggers.push(st);
  });

  if (prefs.reducedMotion || prefs.intensity === "off") {
    return () => triggers.forEach((t) => t.kill());
  }

  // Tier 1: Treatment process timeline
  const timelineWrap = document.querySelector("[data-process-timeline]");
  const lineFill = document.querySelector("[data-process-line]");
  const steps = Array.from(document.querySelectorAll("[data-process-step]"));

  if (timelineWrap && lineFill) {
    const lineAnim = gsap.to(lineFill, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: timelineWrap,
        start: "top 75%",
        end: "bottom 65%",
        scrub: true
      }
    });
    if (lineAnim.scrollTrigger) triggers.push(lineAnim.scrollTrigger);
  }

  steps.forEach((step) => {
    gsap.set(step, { opacity: 0.45 });
    const st = ScrollTrigger.create({
      trigger: step,
      start: "top 72%",
      end: "bottom 35%",
      onEnter: () => {
        step.classList.add("is-active");
        gsap.to(step, { opacity: 1, duration: 0.35, ease: "power2.out" });
      },
      onLeaveBack: () => {
        step.classList.remove("is-active");
        gsap.to(step, { opacity: 0.45, duration: 0.3 });
      }
    });
    triggers.push(st);
  });

  // Before/After single sweep hint
  if (compareController?.el) {
    const sweepState = { pos: 50 };
    const st = ScrollTrigger.create({
      trigger: compareController.el,
      start: "top 82%",
      once: true,
      onEnter: () => {
        gsap
          .timeline()
          .to(sweepState, {
            pos: 30,
            duration: 0.4,
            ease: "power2.inOut",
            onUpdate: () => compareController.setPosition(sweepState.pos)
          })
          .to(sweepState, {
            pos: 70,
            duration: 0.6,
            ease: "power2.inOut",
            onUpdate: () => compareController.setPosition(sweepState.pos)
          })
          .to(sweepState, {
            pos: 50,
            duration: 0.4,
            ease: "power2.out",
            onUpdate: () => compareController.setPosition(sweepState.pos)
          });
      }
    });
    triggers.push(st);
  }

  return () => triggers.forEach((t) => t.kill());
}

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateCountUp } from "../components/count-up.js";

/**
 * Clean scroll-driven effects: progress bar, stats count-up,
 * treatment process timeline, before/after gentle hint, subtle parallax.
 */
export function setupScrollEffects(prefs, { compareController } = {}) {
  const triggers = [];

  // 1. Top scroll progress bar
  const progressBar = document.querySelector(".scroll-progress");
  if (progressBar) {
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        gsap.set(progressBar, { scaleX: self.progress });
      }
    });
    triggers.push(st);
  }

  // 2. Stats count-up
  document.querySelectorAll("[data-count-to]").forEach((el) => {
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () => {
        animateCountUp(el, {
          duration: prefs.reducedMotion ? 0.01 : 1.35,
          enableBlur: false
        });
      }
    });
    triggers.push(st);
  });

  if (prefs.reducedMotion) {
    return () => triggers.forEach((t) => t.kill());
  }

  // 3. Subtle parallax on floating shapes
  document.querySelectorAll("[data-parallax]").forEach((el) => {
    const speed = parseFloat(el.dataset.parallax || "0.18");
    const anim = gsap.to(el, {
      y: () => speed * 100,
      ease: "none",
      scrollTrigger: {
        trigger: el.closest("section") || el,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  });

  // 4. Treatment process timeline (clean opacity transitions)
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
        gsap.to(step, {
          opacity: 1,
          duration: 0.4,
          ease: "power2.out"
        });
      },
      onLeaveBack: () => {
        step.classList.remove("is-active");
        gsap.to(step, {
          opacity: 0.45,
          duration: 0.35
        });
      }
    });
    triggers.push(st);
  });

  // 5. Before/After gentle single sweep hint on enter
  if (compareController?.el) {
    const sweepState = { pos: 50 };
    const st = ScrollTrigger.create({
      trigger: compareController.el,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap
          .timeline()
          .to(sweepState, {
            pos: 30,
            duration: 0.45,
            ease: "power2.inOut",
            onUpdate: () => compareController.setPosition(sweepState.pos)
          })
          .to(sweepState, {
            pos: 70,
            duration: 0.65,
            ease: "power2.inOut",
            onUpdate: () => compareController.setPosition(sweepState.pos)
          })
          .to(sweepState, {
            pos: 50,
            duration: 0.45,
            ease: "power2.out",
            onUpdate: () => compareController.setPosition(sweepState.pos)
          });
      }
    });
    triggers.push(st);
  }

  // 6. Final CTA heading subtle scrubbed scale
  const ctaHeading = document.querySelector("[data-cta-heading]");
  if (ctaHeading) {
    const anim = gsap.fromTo(
      ctaHeading,
      { scale: 0.94 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ctaHeading,
          start: "top 90%",
          end: "top 50%",
          scrub: true
        }
      }
    );
    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  }

  // 7. Scroll-linked word-by-word contrast reveal (Dentora About statement)
  document.querySelectorAll("[data-word-reveal]").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words
      .map((w) => `<span class="word-reveal-item" style="color:#9CA3AF">${w}</span>`)
      .join(" ");
    const spans = el.querySelectorAll(".word-reveal-item");

    const anim = gsap.to(spans, {
      color: "#111827",
      stagger: 0.05,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top 82%",
        end: "bottom 52%",
        scrub: true
      }
    });
    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  });

  // 8. Bento diagnostic bars grow-up on enter
  document.querySelectorAll("[data-bento-bars]").forEach((wrap) => {
    const bars = wrap.querySelectorAll(".bento-bar");
    gsap.set(bars, { scaleY: 0, transformOrigin: "bottom center" });
    const anim = gsap.to(bars, {
      scaleY: 1,
      duration: 0.75,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: wrap,
        start: "top 86%",
        once: true
      }
    });
    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  });

  // 9. Sub-hero 4-step progress bar slide
  const subheroBar = document.querySelector("[data-subhero-bar]");
  if (subheroBar) {
    const anim = gsap.to(subheroBar, {
      xPercent: 250,
      ease: "none",
      scrollTrigger: {
        trigger: "#about",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  }

  // 10. Feature Treatment 24 vertical progress ticks stagger-fill
  document.querySelectorAll("[data-progress-ticks]").forEach((wrap) => {
    const filled = Array.from(wrap.querySelectorAll(".progress-tick.is-filled"));
    if (!filled.length) return;
    gsap.set(filled, { opacity: 0.22, scaleY: 0.5, transformOrigin: "bottom center" });
    const anim = gsap.to(filled, {
      opacity: 1,
      scaleY: 1,
      duration: 0.45,
      stagger: 0.035,
      ease: "power2.out",
      scrollTrigger: {
        trigger: wrap,
        start: "top 86%",
        once: true
      }
    });
    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  });

  return () => {
    triggers.forEach((t) => t.kill());
  };
}

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitText } from "./split-text.js";

/**
 * Tiered scroll reveals:
 * - Tier 1: [data-split] headings (masked rise + optional subtle blur)
 * - Tier 2: [data-reveal] cards, images, FAQ (simple fade-up, NO blur, 0.5-0.8s, stagger <= 0.08, delay <= 0.6s)
 */
export function setupReveals(prefs) {
  const triggers = [];
  const splits = [];

  if (prefs.reducedMotion || prefs.intensity === "off") {
    document
      .querySelectorAll("[data-reveal], [data-reveal-stagger] > *, [data-split]")
      .forEach((el) => {
        gsap.set(el, { clearProps: "all", opacity: 1 });
      });
    return () => {};
  }

  const isFull = prefs.intensity === "full";
  const blurPx = (px) =>
    prefs.allowBlur && isFull ? `blur(${Math.min(px, prefs.maxBlur)}px)` : "none";

  // Tier 1: Headings ([data-split])
  document.querySelectorAll("[data-split]").forEach((el) => {
    const type = el.dataset.split || "words";
    const split = splitText(el, { type });
    splits.push(split);

    const targets =
      type === "lines" ? split.lines : type === "chars" ? split.chars : split.words;

    gsap.set(el, { opacity: 1 });
    gsap.set(targets, {
      yPercent: 95,
      opacity: 0,
      filter: blurPx(8),
      willChange: "transform, opacity"
    });

    const anim = gsap.to(targets, {
      yPercent: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.65,
      stagger: Math.min(0.04, 0.08),
      ease: "power3.out",
      clearProps: "filter,willChange,transform",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true
      }
    });

    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  });

  // Tier 2: Staggered parent groups (fade-up only, no blur)
  const handledChildren = new Set();
  document.querySelectorAll("[data-reveal-stagger]").forEach((parent) => {
    const staggerVal = Math.min(parseFloat(parent.dataset.revealStagger || "0.06") || 0.06, 0.08);
    const children = Array.from(parent.children);
    if (!children.length) return;

    children.forEach((child) => {
      handledChildren.add(child);
      gsap.set(child, { y: 20, opacity: 0, willChange: "transform, opacity" });
    });

    const anim = gsap.to(children, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: staggerVal,
      ease: "power2.out",
      clearProps: "willChange,transform",
      scrollTrigger: {
        trigger: parent,
        start: "top 86%",
        once: true
      }
    });

    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  });

  // Tier 2: Individual [data-reveal] elements (fade-up only, no blur)
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    if (handledChildren.has(el)) return;

    const delay = Math.min(parseFloat(el.dataset.revealDelay || "0") || 0, 0.6);
    const duration = Math.min(
      Math.max(parseFloat(el.dataset.revealDuration || "0.65") || 0.65, 0.5),
      0.8
    );

    gsap.set(el, { y: 20, opacity: 0, willChange: "transform, opacity" });

    const anim = gsap.to(el, {
      y: 0,
      opacity: 1,
      duration,
      delay,
      ease: "power2.out",
      clearProps: "willChange,transform",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true
      }
    });

    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  });

  return () => {
    triggers.forEach((t) => t.kill());
    splits.forEach((s) => s.revert());
  };
}

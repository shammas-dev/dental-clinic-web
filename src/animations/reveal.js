import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitText } from "./split-text.js";

/**
 * Clean data-attribute driven scroll reveals.
 */
export function setupReveals(prefs) {
  const triggers = [];
  const splits = [];

  if (prefs.reducedMotion) {
    document
      .querySelectorAll("[data-reveal], [data-reveal-stagger] > *, [data-split]")
      .forEach((el) => {
        gsap.set(el, { clearProps: "all", opacity: 1 });
      });
    return () => {};
  }

  const blurPx = (px) =>
    prefs.allowBlur ? `blur(${Math.min(px, prefs.maxBlur)}px)` : "none";

  function getFromVars(type) {
    switch (type) {
      case "fade-down":
        return { y: -24, opacity: 0 };
      case "fade-left":
        return { x: -28, opacity: 0 };
      case "fade-right":
        return { x: 28, opacity: 0 };
      case "scale-in":
        return { scale: 0.94, opacity: 0 };
      case "blur-in":
        return { y: 22, opacity: 0, filter: blurPx(8) };
      case "mask-up":
        return { yPercent: 100, opacity: 0 };
      case "clip-reveal":
        return { clipPath: "inset(0 0 100% 0)", opacity: 1 };
      case "zoom-out":
        return { scale: 1.12, opacity: 0 };
      case "fade-up":
      default:
        return { y: 24, opacity: 0 };
    }
  }

  function getToVars(type, duration, delay) {
    const base = {
      duration,
      delay,
      ease: "power3.out",
      clearProps: "filter,willChange,transform,clipPath"
    };

    if (type === "clip-reveal") {
      return { ...base, clipPath: "inset(0 0 0% 0)", opacity: 1 };
    }
    if (type === "zoom-out") {
      return { ...base, scale: 1, opacity: 1, duration: Math.max(duration, 0.9) };
    }
    if (type === "scale-in") {
      return { ...base, scale: 1, opacity: 1 };
    }
    if (type === "mask-up") {
      return { ...base, yPercent: 0, opacity: 1 };
    }
    return { ...base, x: 0, y: 0, opacity: 1, filter: "blur(0px)" };
  }

  // 1. Heading splits (data-split)
  document.querySelectorAll("[data-split]").forEach((el) => {
    const type = el.dataset.split || "words";
    const split = splitText(el, { type });
    splits.push(split);

    const targets =
      type === "lines" ? split.lines : type === "chars" ? split.chars : split.words;

    gsap.set(el, { opacity: 1 });
    gsap.set(targets, {
      yPercent: 100,
      opacity: 0,
      willChange: "transform, opacity"
    });

    const anim = gsap.to(targets, {
      yPercent: 0,
      opacity: 1,
      duration: 0.55,
      stagger: type === "chars" ? 0.015 : 0.03,
      ease: "power3.out",
      clearProps: "willChange,transform",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true
      }
    });

    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  });

  // 2. Staggered parent groups
  const handledChildren = new Set();
  document.querySelectorAll("[data-reveal-stagger]").forEach((parent) => {
    const staggerVal = parseFloat(parent.dataset.revealStagger || "0.07") || 0.07;
    const children = Array.from(parent.children);
    if (!children.length) return;

    children.forEach((child) => {
      handledChildren.add(child);
      const type = child.dataset.reveal || "fade-up";
      gsap.set(child, {
        ...getFromVars(type),
        willChange: "transform, opacity"
      });
    });

    const firstType = children[0].dataset.reveal || "fade-up";
    const anim = gsap.to(children, {
      ...getToVars(firstType, 0.72, 0),
      stagger: staggerVal,
      scrollTrigger: {
        trigger: parent,
        start: "top 86%",
        once: true
      }
    });

    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  });

  // 3. Individual [data-reveal] elements
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    if (handledChildren.has(el)) return;

    const type = el.dataset.reveal || "fade-up";
    const delay = parseFloat(el.dataset.revealDelay || "0") || 0;
    const duration = parseFloat(el.dataset.revealDuration || "0.75") || 0.75;

    gsap.set(el, {
      ...getFromVars(type),
      willChange: "transform, opacity"
    });

    const anim = gsap.to(el, {
      ...getToVars(type, duration, delay),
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

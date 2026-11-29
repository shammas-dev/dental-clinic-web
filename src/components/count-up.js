import gsap from "gsap";

export function animateCountUp(el, { duration = 1.6, enableBlur = true } = {}) {
  const target = parseFloat(el.dataset.countTo || "0");
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const suffix = el.dataset.suffix || "";
  const obj = { val: 0 };

  if (enableBlur) {
    gsap.set(el, { filter: "blur(6px)" });
  }

  return gsap.to(obj, {
    val: target,
    duration,
    ease: "power2.out",
    onStart: () => {
      if (enableBlur) {
        gsap.to(el, {
          filter: "blur(0px)",
          duration: 0.7,
          ease: "power2.out",
          clearProps: "filter"
        });
      }
    },
    onUpdate: () => {
      const formatted =
        decimals > 0
          ? obj.val.toFixed(decimals)
          : Math.round(obj.val).toLocaleString("en-IN");
      el.textContent = `${formatted}${suffix}`;
    }
  });
}

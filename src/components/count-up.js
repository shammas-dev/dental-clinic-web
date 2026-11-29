import gsap from "gsap";

export function animateCountUp(el, { duration = 1.2 } = {}) {
  const target = parseFloat(el.dataset.countTo || "0");
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const suffix = el.dataset.suffix || "";
  const obj = { val: 0 };

  return gsap.to(obj, {
    val: target,
    duration,
    ease: "power2.out",
    onUpdate: () => {
      const formatted =
        decimals > 0
          ? obj.val.toFixed(decimals)
          : Math.round(obj.val).toLocaleString("en-IN");
      el.textContent = `${formatted}${suffix}`;
    }
  });
}

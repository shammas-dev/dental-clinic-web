export function initAccordion(containerSelector) {
  const root = document.querySelector(containerSelector);
  if (!root) return;

  const triggers = root.querySelectorAll(".faq-item__trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      // Close others for a clean single-open accordion
      triggers.forEach((other) => {
        if (other !== btn) {
          other.setAttribute("aria-expanded", "false");
          const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          otherPanel?.classList.remove("is-open");
        }
      });

      btn.setAttribute("aria-expanded", String(!expanded));
      panel?.classList.toggle("is-open", !expanded);
    });
  });
}

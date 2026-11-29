/**
 * Custom lightweight text splitter (words / lines / chars) — no paid plugins.
 * Preserves inline highlight elements (e.g. .hero__highlight) when splitting words.
 */

export function splitText(element, { type = "words" } = {}) {
  if (!element) return { words: [], lines: [], chars: [], revert: () => {} };

  if (!element.dataset.originalHtml) {
    element.dataset.originalHtml = element.innerHTML;
  }

  const words = [];
  const chars = [];
  const lines = [];

  if (type === "lines") {
    // Wrap words temporarily to detect line breaks by offsetTop
    const rawWords = element.textContent.trim().split(/\s+/);
    element.innerHTML = rawWords
      .map((w) => `<span class="split-measure" style="display:inline-block">${w}</span>`)
      .join(" ");

    const spans = Array.from(element.querySelectorAll(".split-measure"));
    const groups = [];
    let currentTop = null;
    let currentLine = [];

    spans.forEach((span) => {
      const top = Math.round(span.offsetTop);
      if (currentTop === null || Math.abs(top - currentTop) <= 4) {
        currentTop = top;
        currentLine.push(span.textContent);
      } else {
        groups.push(currentLine.join(" "));
        currentLine = [span.textContent];
        currentTop = top;
      }
    });
    if (currentLine.length) groups.push(currentLine.join(" "));

    element.innerHTML = groups
      .map(
        (lineText) =>
          `<span class="split-line-mask"><span class="split-line-inner">${lineText}</span></span>`
      )
      .join("");

    lines.push(...element.querySelectorAll(".split-line-inner"));
  } else if (type === "chars") {
    const text = element.textContent;
    element.innerHTML = text
      .split(/(\s+)/)
      .map((part) => {
        if (/^\s+$/.test(part)) return part;
        const charHtml = Array.from(part)
          .map(
            (ch) =>
              `<span class="split-char-mask"><span class="split-char-inner">${ch}</span></span>`
          )
          .join("");
        return `<span style="display:inline-block;white-space:nowrap">${charHtml}</span>`;
      })
      .join("");
    chars.push(...element.querySelectorAll(".split-char-inner"));
  } else {
    // Default: "words", preserving child element classes (such as .hero__highlight)
    const nodes = Array.from(element.childNodes);
    const fragment = document.createDocumentFragment();

    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            fragment.appendChild(document.createTextNode(part));
          } else {
            const mask = document.createElement("span");
            mask.className = "split-word-mask";
            const inner = document.createElement("span");
            inner.className = "split-word-inner";
            inner.textContent = part;
            mask.appendChild(inner);
            fragment.appendChild(mask);
            words.push(inner);
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const mask = document.createElement("span");
        mask.className = "split-word-mask";
        const inner = document.createElement("span");
        inner.className = `split-word-inner ${node.className || ""}`.trim();
        inner.textContent = node.textContent;
        mask.appendChild(inner);
        fragment.appendChild(mask);
        words.push(inner);
      }
    });

    element.innerHTML = "";
    element.appendChild(fragment);
  }

  return {
    words,
    lines,
    chars,
    revert: () => {
      if (element.dataset.originalHtml !== undefined) {
        element.innerHTML = element.dataset.originalHtml;
      }
    }
  };
}

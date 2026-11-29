# QA Checklist

Run through every item before marking a clinic site ready for production:

## Viewports & Layout
- [ ] **360px** (small Android phone): zero horizontal scroll (`document.documentElement.scrollWidth <= window.innerWidth`).
- [ ] **390px** (iPhone): hero headline, 2-line subheadline, `Book on WhatsApp` CTA, and trust signal visible above the fold without scrolling.
- [ ] **768px** (tablet): grids wrap cleanly, no orphaned cards.
- [ ] **1280px** (desktop): max-width container centered, 3D tooth never overlaps CTAs.
- [ ] **DEMO badge / floating WhatsApp / mobile sticky bar**: zero overlap at 320px, 360px, 768px, 1024px, and 1440px.
- [ ] **Tap targets**: all buttons/links/toggles are at least `44x44px` with `>= 8px` spacing.

## Performance & Throttling
- [ ] Chrome DevTools **Slow 4G + 4x CPU throttle**: hero text readable immediately (no 3s+ blank screen), 3D tooth lazy-loads after first paint.
- [ ] Lighthouse Mobile: **Performance 90+**, **Accessibility 95+**, **Best Practices 95+**, **SEO 100** (when `isDemo: false`).

## Accessibility & Reduced States
- [ ] **Reduced Motion ON**: no blur, no parallax, no auto-sweep, no auto-rotating carousel, no 3D motion, rotating word freezes on first word.
- [ ] **JavaScript Disabled**: `<noscript>` block displays clinic name, address, phone, hours, and working WhatsApp link; `dist/index.html` pre-rendered hero text is readable.
- [ ] **Keyboard Only (`Tab`, `Enter`, `Space`, `Esc`, `Arrows`)**: skip link works, mobile menu traps focus and closes on `Esc`, FAQ accordion toggles, carousel pauses/advances, Before/After slider moves with Left/Right arrows.
- [ ] **Form Validation**: 10-digit Indian phone validation shows `aria-invalid="true"` + linked `aria-describedby` error; valid submit opens WhatsApp and reveals `role="status"` thank-you fallback.

## Conversion & SEO
- [ ] Every WhatsApp button opens `https://wa.me/<number>?text=...` with clinic/service name and `(via website)`.
- [ ] `dist/robots.txt` and `dist/sitemap.xml` match `isDemo` and `seo.canonicalUrl`.

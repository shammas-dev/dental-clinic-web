# Dental Clinic Reusable Git Template

A conversion-focused, accessible, config-driven dental clinic template built with **Vite**, **vanilla ES modules**, **GSAP + ScrollTrigger**, **Lenis**, and lazy-loaded **Three.js**.

---

## 1. Quick Start

```bash
npm install
npm run check    # Validate site.config.js & verify all /public/images files exist
npm run dev      # Start dev server at http://localhost:5173
npm run build    # Runs check-config -> vite build -> post-build pre-render
npm run preview  # Preview dist/ locally
```

---

## 2. Create a New Clinic Branch (`new-clinic` script)

```bash
npm run new-clinic -- --name "Bright Care Dental" --city "Kannur"
```

This updates `src/config/site.config.js` with the clinic name, city, and slug, and prints the exact `git checkout -b demo/<slug>` commands.

---

## 3. Config Fields (`src/config/site.config.js`)

| Field | Purpose |
| :--- | :--- |
| `isDemo` | `true` shows DEMO badge + `noindex, nofollow` + `Disallow: /` in `robots.txt`. Set `false` for production. |
| `cta` | `{ primaryLabel: "Book on WhatsApp", secondaryLabel: "Call Now" }` |
| `offer` | `{ enabled, badgeText, title, description }` — renders hero offer badge + offer strip below stats. |
| `trust` | `{ registrationNumber, councilName, licenseText, googleRating, googleReviewCount, googleReviewsUrl }` |
| `ml` | `{ heroSubheadline, ctaHint }` — Malayalam secondary lines. |
| `contact` | `{ workingHours, parkingInfo, walkInPolicy, landmark }` |
| `map` | `{ lazyEmbed: true }` — renders a lightweight "Open in Google Maps" card until tapped. |
| `geo` | `{ lat, lng }` — used in `Dentist` LocalBusiness JSON-LD. |
| `analytics` | `{ plausibleDomain, gaMeasurementId }` — optional click tracking (`whatsapp_click`, `call_click`, `form_submit`). |
| `animation` | `{ enableBlur, enableSmoothScroll, enable3D, liteMode, intensity: "full" | "subtle" | "off" }` |

---

## 4. Build-Time Pre-Render (`scripts/prerender.js`)

After `vite build`, `scripts/prerender.js` automatically injects into `dist/index.html`:
- `<title>`, `<meta name="description">`, `robots`, canonical, Open Graph, and Twitter tags
- `Dentist` LocalBusiness JSON-LD schema
- Static hero `<h1>`, subheadline, and WhatsApp/Call links inside `#app`
- `<noscript>` clinic fallback block
- `dist/robots.txt` and `dist/sitemap.xml`

---

## 5. Per-Clinic Launch Checklist

1. Replace images in `public/images/` (including a `1200x630` OG image).
2. Update `clinicName`, `doctorName`, `phone`, `whatsapp.number`, `address`, `geo`, `trust`, and `seo.canonicalUrl` in `src/config/site.config.js`.
3. Replace `"Sample"` testimonials with verified `"Google"` or `"Practo"` reviews.
4. Set `isDemo: false`.
5. Run `npm run check && npm run build` and verify against `docs/QA-CHECKLIST.md`.

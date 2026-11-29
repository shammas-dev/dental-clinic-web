# Dental Clinic Reusable Git Template

A reusable, config-driven, mobile-first dental clinic website template built with **Vite**, **vanilla ES modules**, **GSAP + ScrollTrigger**, **Lenis**, and **Three.js**.

Create one git branch per clinic and edit **only** `src/config/site.config.js` (plus images in `public/images/`) to launch a tailored demo or production site.

---

## 1. Quick Start

```bash
npm install
npm run dev      # Start local dev server at http://localhost:5173
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
```

---

## 2. What to Edit Per Clinic

1. **`src/config/site.config.js`** — Update clinic name, doctor details, copy, WhatsApp number, phone, email, address, Google Maps embed URL, theme colors, services, pricing, testimonials, FAQs, and SEO metadata.
2. **`public/images/`** — Replace placeholder images with real clinic photos (hero, doctor portrait, before/after pair, and optional gallery). See `public/images/README.md` for recommended dimensions.

No other source files need to be touched.

---

## 3. Git Branching Workflow (Multi-Clinic Demos)

Keep `main` as the clean, generic template. For each clinic:

```bash
git checkout main
git pull
git checkout -b demo/<clinic-slug>

# Edit ONLY src/config/site.config.js and public/images/
git add src/config/site.config.js public/images/
git commit -m "feat: configure demo for <Clinic Name>"
git push -u origin demo/<clinic-slug>
```

When connected to Netlify with **Branch Deploys** enabled, every `demo/<clinic-slug>` branch automatically gets its own live preview URL (e.g. `https://demo-clinic-slug--your-site.netlify.app`).

---

## 4. Switching from Demo to Production

In `src/config/site.config.js`:

```js
isDemo: false,
```

Setting `isDemo: false` automatically:
- Removes the floating `DEMO` badge
- Removes the footer demo disclaimer line
- Switches `<meta name="robots">` from `noindex, nofollow` to `index, follow`
- Enables full SEO indexability with JSON-LD `Dentist` schema

---

## 5. Netlify Deploy Steps

1. Push the repository to GitHub/GitLab/Bitbucket.
2. In Netlify, click **Add new site → Import an existing project**.
3. `netlify.toml` is already configured:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. (Optional) Under **Site configuration → Build & deploy → Branches**, enable **All** (or specific `demo/*`) branch deploys for instant per-clinic preview URLs.

---

## 6. Animation System Cheat Sheet

### Config Toggles (`src/config/site.config.js`)

```js
animation: {
  enableBlur: true,         // Toggle filter: blur() transitions
  enableSmoothScroll: true, // Toggle Lenis smooth scroll
  enable3D: true,           // Toggle Three.js hero tooth scene (false = static SVG/orb fallback)
  liteMode: "auto"          // "auto" | true | false (auto disables blur & reduces particles on <=4 cores / <=4GB RAM)
}
```

### Data-Attributes (`src/animations/reveal.js` & `scroll-effects.js`)

| Attribute | Values / Example | Behavior |
| :--- | :--- | :--- |
| `data-reveal` | `fade-up`, `fade-down`, `fade-left`, `fade-right`, `scale-in`, `blur-in`, `mask-up`, `clip-reveal`, `zoom-out` | Scroll-triggered entrance (`start: "top 85%"`, `once: true`). |
| `data-reveal-delay` | `"0.2"` | Delay in seconds before the reveal starts. |
| `data-reveal-duration` | `"1"` | Custom duration in seconds. |
| `data-reveal-stagger` | `"0.08"` (or empty for default `0.1`) | Placed on a parent container; animates direct children in sequence. |
| `data-split` | `"words"`, `"lines"`, `"chars"` | Splits heading text into masked spans and reveals with stagger + blur. |
| `data-parallax` | `"0.2"` (positive or negative float) | Scrubbed vertical parallax speed multiplier. |
| `data-marquee-shift` | `"-60"` or `"60"` | Subtle horizontal text shift scrubbed with scroll. |
# dental-clinic-web

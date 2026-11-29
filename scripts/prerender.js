/**
 * Post-build pre-render script.
 * Injects SEO tags, OG/Twitter tags, JSON-LD, static hero HTML, <noscript>,
 * and generates dist/robots.txt and dist/sitemap.xml from site.config.js.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import siteConfig from "../src/config/site.config.js";
import { buildDentistSchema } from "../src/utils/seo.js";
import { getBookingUrl } from "../src/utils/whatsapp.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const htmlPath = path.join(distDir, "index.html");

if (!fs.existsSync(htmlPath)) {
  console.error("[prerender] dist/index.html not found. Run vite build first.");
  process.exit(1);
}

let html = fs.readFileSync(htmlPath, "utf8");

const { seo = {}, isDemo, clinicName, address, phone, workingHours } = siteConfig;
const canonical = String(seo.canonicalUrl || "").replace(/\/+$/, "") + "/";
const robotsMeta = isDemo ? "noindex, nofollow" : "index, follow";
const waUrl = getBookingUrl(siteConfig);
const schemaJson = JSON.stringify(buildDentistSchema(siteConfig));

const headInject = `
    <meta name="robots" content="${robotsMeta}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${seo.title || clinicName}" />
    <meta property="og:description" content="${seo.description || ""}" />
    <meta property="og:image" content="${seo.ogImage || ""}" />
    <meta property="og:url" content="${canonical}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${seo.title || clinicName}" />
    <meta name="twitter:description" content="${seo.description || ""}" />
    <meta name="twitter:image" content="${seo.ogImage || ""}" />
    <script id="clinic-jsonld" type="application/ld+json">${schemaJson}</script>
`;

html = html
  .replace(/<title>.*?<\/title>/s, `<title>${seo.title || clinicName}</title>`)
  .replace(
    /<meta\s+name="description"[^>]*>/is,
    `<meta name="description" content="${seo.description || ""}" />`
  )
  .replace("</head>", `${headInject}  </head>`);

const staticHero = `<div id="app">
      <section class="hero-prerender" aria-label="Clinic overview">
        <h1>${siteConfig.heroHeadline}</h1>
        <p>${siteConfig.heroSubheadline}</p>
        <p>
          <a href="${waUrl}">${siteConfig.cta?.primaryLabel || "Book on WhatsApp"}</a>
          <a href="tel:${phone.replace(/\s+/g, "")}">${siteConfig.cta?.secondaryLabel || "Call Now"}: ${phone}</a>
        </p>
      </section>
    </div>`;

html = html.replace('<div id="app"></div>', staticHero);

const noscriptBlock = `<noscript>
      <div class="noscript-fallback">
        <p><strong>${clinicName}</strong></p>
        <p>${address}</p>
        <p>Phone: ${phone} | ${workingHours}</p>
        <p><a href="${waUrl}">${siteConfig.cta?.primaryLabel || "Book on WhatsApp"}</a></p>
      </div>
    </noscript>`;

html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, noscriptBlock);

fs.writeFileSync(htmlPath, html, "utf8");

// Generate dist/robots.txt
const robotsTxt = isDemo
  ? "User-agent: *\nDisallow: /\n"
  : `User-agent: *\nAllow: /\nSitemap: ${canonical}sitemap.xml\n`;
fs.writeFileSync(path.join(distDir, "robots.txt"), robotsTxt, "utf8");

// Generate dist/sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${canonical}</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

console.log(`[prerender] Pre-rendered dist/index.html, robots.txt, and sitemap.xml (${robotsMeta})`);

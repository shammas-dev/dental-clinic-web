/**
 * Pre-build config validator.
 * Fails the build with a clear message if required fields are empty,
 * if images listed in site.config.js are missing from /public,
 * or if placeholder clinic data remains when isDemo is false.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import siteConfig from "../src/config/site.config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");

const errors = [];

const requiredPaths = [
  ["clinicName", siteConfig.clinicName],
  ["doctorName", siteConfig.doctorName],
  ["phone", siteConfig.phone],
  ["address", siteConfig.address],
  ["city", siteConfig.city],
  ["whatsapp.number", siteConfig.whatsapp?.number],
  ["seo.title", siteConfig.seo?.title],
  ["seo.description", siteConfig.seo?.description],
  ["seo.canonicalUrl", siteConfig.seo?.canonicalUrl]
];

for (const [label, val] of requiredPaths) {
  if (!val || String(val).trim() === "") {
    errors.push(`Missing required config field: ${label}`);
  }
}

// Verify all configured images exist in /public
const images = siteConfig.images || {};
for (const [key, relPath] of Object.entries(images)) {
  if (!relPath || typeof relPath !== "string") continue;
  const cleanRel = relPath.replace(/^\/+/, "");
  const fullPath = path.join(publicDir, cleanRel);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing image for images.${key}: public/${cleanRel}`);
  }
}

// Guard against shipping placeholder copy to production
if (siteConfig.isDemo === false) {
  if (siteConfig.clinicName === "Smile Dental Care") {
    errors.push(
      'isDemo is false, but clinicName is still placeholder "Smile Dental Care". Update src/config/site.config.js.'
    );
  }
  if (siteConfig.doctorName === "Dr. Anjali Nair") {
    errors.push(
      'isDemo is false, but doctorName is still placeholder "Dr. Anjali Nair". Update src/config/site.config.js.'
    );
  }
  if (String(siteConfig.seo?.canonicalUrl || "").includes("smiledentalcare.example")) {
    errors.push(
      "isDemo is false, but seo.canonicalUrl is still the placeholder example domain."
    );
  }
}

if (errors.length) {
  console.error("\n[check-config] Configuration check failed:\n");
  errors.forEach((e) => console.error(`  - ${e}`));
  console.error("");
  process.exit(1);
}

console.log(
  `[check-config] OK (${siteConfig.clinicName} — mode: ${siteConfig.isDemo ? "DEMO" : "PRODUCTION"})`
);

/**
 * Injects SEO metadata, Open Graph tags, robots directive, canonical link,
 * and JSON-LD Dentist LocalBusiness schema from site.config.js.
 */

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function injectSeo(config) {
  const { seo = {}, isDemo, clinicName, phone, email, address, city, workingHours } =
    config;

  if (seo.title) {
    document.title = seo.title;
  }

  upsertMeta("name", "description", seo.description);
  upsertMeta("name", "robots", isDemo ? "noindex, nofollow" : "index, follow");

  // Open Graph
  upsertMeta("property", "og:type", "website");
  upsertMeta("property", "og:title", seo.title || clinicName);
  upsertMeta("property", "og:description", seo.description);
  upsertMeta("property", "og:image", seo.ogImage);
  upsertMeta("property", "og:url", seo.canonicalUrl);

  // Twitter
  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", seo.title || clinicName);
  upsertMeta("name", "twitter:description", seo.description);

  // Canonical
  upsertLink("canonical", seo.canonicalUrl);

  // JSON-LD Schema.org Dentist
  const existingLd = document.getElementById("clinic-jsonld");
  if (existingLd) existingLd.remove();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinicName,
    description: seo.description,
    url: seo.canonicalUrl,
    image: seo.ogImage,
    telephone: phone,
    email,
    openingHours: workingHours,
    priceRange: "₹₹",
    medicalSpecialty: "Dentistry",
    areaServed: city,
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressLocality: city
    }
  };

  const script = document.createElement("script");
  script.id = "clinic-jsonld";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

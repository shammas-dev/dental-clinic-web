/**
 * Scaffold a new clinic config in src/config/site.config.js and print git branch steps.
 * Usage: npm run new-clinic -- --name "Bright Care Dental" --city "Kannur"
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const configPath = path.join(rootDir, "src", "config", "site.config.js");

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--name" && argv[i + 1]) out.name = argv[++i];
    if (argv[i] === "--city" && argv[i + 1]) out.city = argv[++i];
  }
  return out;
}

function slugify(str) {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const { name, city } = parseArgs(process.argv.slice(2));
if (!name || !city) {
  console.error(
    'Usage: npm run new-clinic -- --name "Clinic Name" --city "City Name"'
  );
  process.exit(1);
}

const slug = slugify(name);
let source = fs.readFileSync(configPath, "utf8");

source = source
  .replace(/Smile Dental Care/g, name)
  .replace(/Kasaragod/g, city)
  .replace(/smiledentalcare\.example/g, `${slug}.example`);

fs.writeFileSync(configPath, source, "utf8");

console.log(`\nUpdated src/config/site.config.js for "${name}" (${city}).`);
console.log("\nNext git steps:\n");
console.log(`  git checkout -b demo/${slug}`);
console.log("  git add src/config/site.config.js");
console.log(`  git commit -m "feat: configure demo for ${name}"`);
console.log(`  git push -u origin demo/${slug}\n`);

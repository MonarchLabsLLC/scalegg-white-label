#!/usr/bin/env node
// Copy Feature Atlas maps into feature-atlas/data/.
//
// Usage: node scripts/sync-feature-atlas-data.mjs <source-directory> [--dry-run]
//
// Copies every <slug>.json from the source directory whose slug is in
// feature-atlas/registry.json (plus screenshots.json when present). Invalid JSON
// and unknown slugs are skipped with a warning. Files marked "_fixture": true in
// the source are copied as <slug>.fixture.json so they never replace a real map.
// Existing fixtures stay in place; the generator ignores a fixture once a real
// <slug>.json exists. Then run: node scripts/build-feature-atlas.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(root, "feature-atlas", "data");
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const source = args.find((arg) => !arg.startsWith("--"));

if (!source) {
  console.error("Usage: node scripts/sync-feature-atlas-data.mjs <source-directory> [--dry-run]");
  process.exit(1);
}
const sourceDir = path.resolve(source);
if (!fs.existsSync(sourceDir) || !fs.statSync(sourceDir).isDirectory()) {
  console.error(`Not a directory: ${sourceDir}`);
  process.exit(1);
}

const registry = JSON.parse(fs.readFileSync(path.join(root, "feature-atlas", "registry.json"), "utf8"));
const known = new Set([...registry.apps, ...(registry.platform || [])].map((app) => app.slug));
fs.mkdirSync(dataDir, { recursive: true });

let copied = 0;
let unchanged = 0;
const skipped = [];
for (const file of fs.readdirSync(sourceDir).filter((name) => name.endsWith(".json")).sort()) {
  const from = path.join(sourceDir, file);
  const text = fs.readFileSync(from, "utf8");
  let data;
  try { data = JSON.parse(text); } catch (error) { skipped.push(`${file} (invalid JSON: ${error.message})`); continue; }

  let target;
  if (file === "screenshots.json") {
    target = "screenshots.json";
  } else {
    const slug = data.slug || file.replace(/(\.fixture)?\.json$/, "");
    if (!known.has(slug)) { skipped.push(`${file} (slug "${slug}" is not in the registry)`); continue; }
    if (!Array.isArray(data.areas)) { skipped.push(`${file} (no "areas" array)`); continue; }
    target = data._fixture === true || file.endsWith(".fixture.json") ? `${slug}.fixture.json` : `${slug}.json`;
  }

  const to = path.join(dataDir, target);
  const pretty = `${JSON.stringify(data, null, 2)}\n`;
  if (fs.existsSync(to) && fs.readFileSync(to, "utf8") === pretty) { unchanged++; continue; }
  if (!dryRun) fs.writeFileSync(to, pretty);
  console.log(`${dryRun ? "would copy" : "copied"} ${file} -> feature-atlas/data/${target}`);
  copied++;
}

console.log(`\n${copied} ${dryRun ? "to copy" : "copied"}, ${unchanged} unchanged, ${skipped.length} skipped.`);
skipped.forEach((line) => console.log(`  skipped ${line}`));
if (copied && !dryRun) console.log("Next: node scripts/build-feature-atlas.mjs");

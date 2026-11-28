#!/usr/bin/env node
// Export one app's Feature Atlas map as a Markdown document.
//
// Usage:
//   node scripts/export-atlas-markdown.mjs [app-slug] [output.md]
//
// Defaults to Outreach Agent and docs/<App-Name>-Feature-Atlas.md.
// Reads feature-atlas/data/<app-slug>.json (the same map the Atlas pages are
// built from), feature-atlas/registry.json and feature-atlas/data/screenshots.json.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const slug = process.argv[2] || "outreach-agent";
const mapFile = path.join(root, "feature-atlas", "data", `${slug}.json`);
if (!fs.existsSync(mapFile)) {
  console.error(`No Atlas map at ${path.relative(root, mapFile)}`);
  process.exit(1);
}
const map = JSON.parse(fs.readFileSync(mapFile, "utf8"));
const registry = JSON.parse(fs.readFileSync(path.join(root, "feature-atlas", "registry.json"), "utf8"));
const entry = [...(registry.apps || []), ...(registry.platform || [])].find((a) => a.slug === slug) || {};
const shots = JSON.parse(fs.readFileSync(path.join(root, "feature-atlas", "data", "screenshots.json"), "utf8"));
const appName = map.app || entry.name || slug;
const out = process.argv[3]
  ? path.resolve(process.argv[3])
  : path.join(root, "docs", `${appName.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}-Feature-Atlas.md`);

const SITE = "https://example.com";
const atlasUrl = (p) => `${SITE}/feature-atlas/${slug}/${p ? `${p}/` : ""}`;
const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const lines = [];
const push = (...l) => lines.push(...l);

let featureCount = 0;
const count = (fs_) => fs_.forEach((f) => { featureCount += 1; count(f.children || []); });
map.areas.forEach((a) => count(a.features || []));

push(`# ${appName}: Feature Atlas`, "");
if (map.tagline) push(`> ${clean(map.tagline)}`, "");
if (map.elevator_pitch) push(clean(map.elevator_pitch), "");
const facts = [
  ["Product page", map.site_page ? `${SITE}${map.site_page}` : null],
  ["Open the app", entry.appUrl || entry.site || null],
  ["Online Feature Atlas", atlasUrl("")],
  // The in-app guide is listed only when appUrl is the app's own address, not a stand-in
  // such as The CRM Platform Dashboard app list (registry appUrlWhenLive marks a stand-in).
  ["In-app User Guide", map.in_app_guide_route && entry.appUrl && !entry.appUrlWhenLive ? `${entry.appUrl.replace(/\/$/, "")}${map.in_app_guide_route}` : null],
  ["Plan", entry.tier || null],
  ["Areas", String(map.areas.length)],
  ["Features", String(featureCount)],
].filter(([, v]) => v);
push("| | |", "|---|---|", ...facts.map(([k, v]) => `| ${k} | ${v} |`), "");
push("_Generated from `feature-atlas/data/" + slug + ".json` by `scripts/export-atlas-markdown.mjs`. Edit the map, not this file._", "");

push("## Contents", "");
map.areas.forEach((a, i) => push(`${i + 1}. [${clean(a.name)}](#${anchor(`${i + 1}. ${a.name}`)}) (${(a.features || []).length})`));
push("");

function anchor(text) {
  return clean(text).toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/ /g, "-");
}

function feature(f, parentPath, depth) {
  const p = parentPath ? `${parentPath}/${f.slug}` : f.slug;
  const h = "#".repeat(Math.min(3 + depth, 6));
  push(`${h} ${clean(f.name)}`, "");
  if (f.description) push(`*${clean(f.description)}*`, "");
  const meta = [];
  if (f.nav_path) meta.push(`**Where:** ${clean(f.nav_path)}`);
  if (f.route) meta.push(`**Route:** \`${f.route}\``);
  meta.push(`**Atlas:** ${atlasUrl(p)}`);
  push(meta.join(" · "), "");
  if (f.feature) push(clean(f.feature), "");
  const why = [f.advantage, f.benefit, f.promised_land].filter(Boolean).map(clean).join(" ");
  if (why) push(`**Why it’s better:** ${why}`, "");
  const shot = shots[`${slug}/${f.slug}`];
  if (shot) push(`![${clean(shot.alt)}](${SITE}${shot.src})`, "", `<sub>${clean(shot.caption || shot.title)}</sub>`, "");
  if (f.tags?.length) push(`Tags: ${f.tags.join(", ")}`, "");
  (f.children || []).forEach((c) => feature(c, p, depth + 1));
}

map.areas.forEach((a, i) => {
  push(`## ${i + 1}. ${clean(a.name)}`, "");
  if (a.nav_path) push(`**Where:** ${clean(a.nav_path)}`, "");
  if (a.summary) push(clean(a.summary), "");
  (a.features || []).forEach((f) => feature(f, "", 0));
});

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, `${lines.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`);
console.log(`Wrote ${path.relative(root, out)}: ${map.areas.length} areas, ${featureCount} features.`);

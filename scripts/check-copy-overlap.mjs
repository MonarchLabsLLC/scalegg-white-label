#!/usr/bin/env node
// Measures how much of the template's wording is still on your site.
//
//   git tag template-baseline        # once, right after cloning, before any edits
//   node scripts/check-copy-overlap.mjs [--ref <git-ref>] [--top 25]
//
// For every HTML page that exists both now and at the baseline, it compares the visible
// sentences (plus the title and meta descriptions) and reports the share of 6-word runs that are
// still identical to the template. Every white-label buyer starts from the same template,
// so pages that keep the template's wording duplicate other buyers' sites. It passes when
// the whole site is under 20% and no single page is at 40% or more. Product names, UI
// labels, step lists and prices legitimately keep some pages above zero.

import { execFileSync } from "node:child_process";
import fs from "node:fs";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const ref = opt("--ref", "template-baseline");
const top = Number(opt("--top", "25"));
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 1 << 30 });

try {
  git("rev-parse", "--verify", `${ref}^{commit}`);
} catch {
  console.error(`Unknown git ref "${ref}". Tag the untouched template first (git tag template-baseline <commit>) or pass --ref <commit>.`);
  process.exit(2);
}

const files = git("ls-tree", "-r", "--name-only", ref).split("\n").filter((f) => f.endsWith(".html") && fs.existsSync(f));

// Read all baseline files in one git process.
const batch = execFileSync("git", ["cat-file", "--batch"], {
  input: files.map((f) => `${ref}:${f}`).join("\n") + "\n",
  maxBuffer: 1 << 30
});
const baseline = new Map();
let pos = 0;
for (const f of files) {
  const nl = batch.indexOf(10, pos);
  const size = Number(batch.subarray(pos, nl).toString().split(" ")[2]);
  baseline.set(f, batch.subarray(nl + 1, nl + 1 + size).toString("utf8"));
  pos = nl + 1 + size + 1;
}

const entity = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
// Visible sentences only: each text node (and each meta description) is measured on its
// own, so runs of short labels and names in menus, breadcrumbs and lists don't count.
function segments(html) {
  const body = html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript>[\s\S]*?<\/noscript>/gi, " ");
  const metas = [...body.matchAll(/<meta[^>]+(?:name|property)="[^"]*description"[^>]+content="([^"]*)"[^>]*>/gi)].map((m) => m[1]);
  const title = (body.match(/<title>([^<]*)<\/title>/i) || [, ""])[1];
  const nodes = body.replace(/<head[\s\S]*?<\/head>/i, " ").split(/<[^>]+>/);
  return [title, ...metas, ...nodes]
    .map((t) => t.replace(/&(#\d+|[a-z]+);/gi, (m, e) => (e[0] === "#" ? String.fromCharCode(Number(e.slice(1))) : entity[e.toLowerCase()] ?? " ")))
    .map((t) => t.toLowerCase().match(/[a-z0-9$%’']+/g) || [])
    .filter((w) => w.length >= 6);
}
function grams(html, n = 6) {
  const s = new Set();
  for (const w of segments(html)) for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(" "));
  return s;
}

const rows = [];
let totalOld = 0;
let totalSame = 0;
for (const f of files) {
  const a = grams(baseline.get(f));
  if (a.size < 20) continue;
  const b = grams(fs.readFileSync(f, "utf8"));
  let same = 0;
  for (const g of a) if (b.has(g)) same++;
  totalOld += a.size;
  totalSame += same;
  rows.push({ f, pct: (100 * same) / a.size });
}
rows.sort((x, y) => y.pct - x.pct);
const overall = (100 * totalSame) / Math.max(1, totalOld);
const over = rows.filter((r) => r.pct >= 40).length;
const pass = overall < 20 && over === 0;
console.log(`Compared ${rows.length} pages with ${ref}. Overall ${overall.toFixed(1)}% of the template's 6-word runs remain (target under 20%). ${over} page(s) at 40% or more (target 0). ${pass ? "PASS" : "Keep rewriting the pages at the top of this list."}\n`);
for (const r of rows.slice(0, top)) console.log(`${r.pct.toFixed(1).padStart(5)}%  ${r.f}`);
process.exit(pass ? 0 : 1);

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import nunjucks from "nunjucks";

import ratecardData from "../src/_data/ratecard.js";
import { renderableFormats } from "../src/libs/youtube-stats.js";

const env = new nunjucks.Environment(new nunjucks.FileSystemLoader("src/_includes"), {
  autoescape: true,
});

env.addFilter("localeString", (num, locale = "id-ID") => {
  const n = Number(num);
  if (!Number.isFinite(n)) return String(num);
  return n.toLocaleString(locale);
});
env.addFilter("localeDate", (value, locale = "id-ID") => {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });
});

const YOUTUBE = {
  stats: { subscribers: 7270, totalViews: 395138, videoCount: 895 },
  momentum: {
    videosLast12Months: 163,
    viewsLast12Months: 67056,
    uploadsPerMonth: 13.6,
  },
  formats: {
    episode: { n: 85, median: 302, min: 109, max: 1539 },
    shorts: { n: 89, median: 219, min: 54, max: 2437 },
    recorded: { n: 1, median: 192, min: 192, max: 192 },
  },
  window: {
    videosSummarized: 175,
    statsFrom: "2025-09-18",
    statsTo: "2026-11-25",
    matureMinDays: 21,
  },
  updatedAt: "2026-12-16T09:00:00.000Z",
};

function render(ratecard = ratecardData, youtube = YOUTUBE) {
  const formatKeys = youtube?.formats ? renderableFormats(youtube.formats) : [];
  return env.renderString(
    '{% import "ratecard_body.njk" as rc %}{{ rc.ratecardBody(ratecard, youtube, formatKeys) }}',
    { ratecard, youtube, formatKeys },
  );
}

test("renders live YouTube stats in Indonesian locale format", () => {
  const html = render();
  assert.match(html, /7\.270/);
  assert.match(html, /395\.138/);
  assert.match(html, /895/);
  assert.match(html, /13,6/);
});

const rp = (n) => `Rp ${n.toLocaleString("id-ID").replace(/\./g, "\\.")}`;
const itemPrice = (name) => {
  const found = ratecardData.items.find((i) => i.name === name);
  if (!found) throw new Error(`Unknown rate card item: ${name}`);
  return found.price;
};

test("renders packages, unit prices, and extras in id-ID currency format", () => {
  const html = render();
  for (const pkg of ratecardData.packages) {
    assert.ok(html.includes(pkg.name.replace(/&/g, "&amp;")), pkg.name);
    assert.match(html, new RegExp(rp(pkg.price)));
    if (pkg.regularPrice) {
      assert.match(html, new RegExp(rp(pkg.regularPrice)));
      assert.match(html, new RegExp(`Hemat ${rp(pkg.regularPrice - pkg.price)}`));
    }
  }
  for (const item of ratecardData.items) {
    assert.match(html, new RegExp(rp(item.price)));
  }
  for (const extra of ratecardData.extras) {
    assert.ok(html.includes(extra.name), extra.name);
    assert.ok(html.includes(extra.surcharge), extra.surcharge);
  }
  assert.match(html, /Biaya Tambahan/);
  assert.match(html, /Rp 2\.750\.000/);
  assert.match(html, /Rp 7\.500\.000/);
});

test("keeps the choice small: 3 packages, exactly one featured, at most 5 unit items", () => {
  assert.equal(ratecardData.packages.length, 3);
  const featured = ratecardData.packages.filter((p) => p.featured);
  assert.equal(featured.length, 1);
  assert.equal(featured[0].name, "Short-Form Lintas Kanal");
  assert.ok(ratecardData.items.length <= 5);

  const html = render();
  assert.equal(html.match(/Paling populer/g)?.length, 1);
  assert.match(html, /ratecard-bundle-featured/);
});

test("package regularPrice equals the sum of its unit-price components and beats them", () => {
  for (const pkg of ratecardData.packages) {
    if (!pkg.components) {
      assert.equal(pkg.regularPrice, undefined, `${pkg.name} has no components to strike through`);
      continue;
    }
    const sum = pkg.components.reduce((total, name) => total + itemPrice(name), 0);
    assert.equal(pkg.regularPrice, sum, pkg.name);
    assert.ok(pkg.price < pkg.regularPrice, `${pkg.name} must be cheaper than à la carte`);
  }
});

test("Ngobrolin WEB multi-episode option is 4 sponsor sessions + Amplifier, discounted", () => {
  const sponsor = ratecardData.packages.find((p) => p.name === "Sponsor Mention & Livestream");
  const { option } = sponsor;
  assert.equal(option.regularPrice, sponsor.price * 4 + itemPrice("Amplifier X & LinkedIn"));
  assert.ok(option.price < option.regularPrice);
  const html = render();
  assert.match(html, new RegExp(`hemat ${rp(option.regularPrice - option.price)}`));
  assert.match(html, /30–60 detik/);
  assert.match(html, /tautan di deskripsi/i);
});

test("all non-anchor links open in a new tab with rel=noopener noreferrer", () => {
  const html = render();
  const anchors = [...html.matchAll(/<a\s+([^>]+)>/g)].map((m) => m[1]);
  assert.ok(anchors.length > 0);
  for (const attrs of anchors) {
    if (/href="#/.test(attrs)) continue;
    assert.match(attrs, /target="_blank"/, attrs);
    assert.match(attrs, /rel="noopener noreferrer"/, attrs);
  }
});

test("renders both email and WhatsApp contact actions", () => {
  const html = render();
  assert.match(html, /mailto:rizafahmi@gmail\.com/);
  assert.match(html, /https:\/\/wa\.me\/628128231512/);
  assert.match(html, /\+62 812 823 1512/);
});

test("renders audience stats per channel and omits a channel with empty stats", () => {
  const defaultHtml = render();
  assert.match(defaultHtml, /Jangkauan Instagram/);
  assert.match(defaultHtml, /6\.773/);
  assert.match(defaultHtml, /815/);
  assert.match(defaultHtml, /Jangkauan X &amp; LinkedIn/);
  assert.match(defaultHtml, /href="https:\/\/x\.com\/rizafahmi22"[^>]*>@rizafahmi22<\/a>/);
  assert.match(
    defaultHtml,
    /href="https:\/\/www\.linkedin\.com\/in\/rizafahmi\/"[^>]*>in\/rizafahmi<\/a>/,
  );
  assert.match(defaultHtml, /11\.187/);

  const withoutIg = render({
    ...ratecardData,
    audiences: ratecardData.audiences.map((a) =>
      a.name === "Instagram" ? { ...a, stats: [] } : a,
    ),
  });
  assert.doesNotMatch(withoutIg, /Jangkauan Instagram/);
  assert.match(withoutIg, /Jangkauan X &amp; LinkedIn/);
});

test("degrades gracefully when YouTube statistics are missing", () => {
  const html = render(ratecardData, { stats: {} });
  assert.match(html, /belum tersedia/i);
  assert.doesNotMatch(html, /NaN/);
  assert.doesNotMatch(html, /undefined/);
});

test("ratecard page is unlisted (noindex, excluded from collections, sitemap, and Pagefind)", () => {
  const page = readFileSync("src/ratecard-page.njk", "utf8");
  assert.match(page, /^permalink:\s*\/ratecard\/\s*$/m);
  assert.match(page, /^noindex:\s*true\s*$/m);
  assert.match(page, /^eleventyExcludeFromCollections:\s*true\s*$/m);
  assert.match(page, /^pageCss:\s*ratecard\.css\s*$/m);
  assert.match(page, /data-pagefind-ignore/);
  assert.doesNotMatch(page, /data-pagefind-body/);

  const sitemap = readFileSync("src/sitemap.njk", "utf8");
  assert.doesNotMatch(sitemap, /\/ratecard\//);
});

test("Canva /ratecard redirect has been removed", () => {
  const redirects = readFileSync("src/redirects.njk", "utf8");
  assert.doesNotMatch(redirects, /^\/ratecard\s+/m);
});

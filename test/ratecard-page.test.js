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

test("renders all curated bundles and channel rates in id-ID currency format", () => {
  const html = render();
  for (const bundle of ratecardData.bundles) {
    assert.match(html, new RegExp(bundle.name));
  }
  assert.match(html, /Rp 4\.000\.000/);
  assert.match(html, /Rp 14\.000\.000/);
  assert.match(html, /Rp 6\.000\.000/);
  assert.match(html, /Rp 10\.000\.000/);
  assert.match(html, /Rp 3\.500\.000/);
  assert.match(html, /Rp 2\.500\.000/);
  assert.match(html, /Rp 1\.500\.000/);
  assert.match(html, /Rp 1\.000\.000/);
  assert.match(html, /Rp 2\.000\.000/);
});

test("renders both email and WhatsApp contact actions", () => {
  const html = render();
  assert.match(html, /mailto:rizafahmi@gmail\.com/);
  assert.match(html, /https:\/\/wa\.me\/628128231512/);
  assert.match(html, /\+62 812 823 1512/);
});

test("renders default curated Instagram stats and omits block when empty", () => {
  const defaultHtml = render();
  assert.match(defaultHtml, /Jangkauan Instagram/);
  assert.match(defaultHtml, /6\.773/);
  assert.match(defaultHtml, /815/);

  const withoutIg = render({
    ...ratecardData,
    instagram: { ...ratecardData.instagram, stats: [] },
  });
  assert.doesNotMatch(withoutIg, /Jangkauan Instagram/);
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

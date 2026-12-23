/* Pixel Perfect Digital Solutions - floating-layer planner (build tool)
   ------------------------------------------------------------------------
   Not loaded by any page. It measures the real layout of each band and draws
   the field: the top and bottom breathing space, the side gutters and the
   gaps between blocks, split by quota so the composition stays balanced and
   no word ever lands behind content. Run it from the browser console on a
   live page, at 1440x900 and at 390x844, and paste the two results into
   float-plan.js:

     copy(JSON.stringify(window.__ppFloatPlan()))

   float-plan.js holds the output of the last run. Re-run this after any
   layout change; nothing on the site depends on this file at runtime.
   ------------------------------------------------------------------------ */

(() => {
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const WORDS = [
  "Meta Ads", "Google Ads", "SEO", "Reels", "Landing Page", "Shopify",
  "WordPress", "Next.js", "React", "Figma", "Canva", "GA4", "WhatsApp API",
  "Framer", "Zapier", "Copywriting", "Brand Kit", "Analytics"
];
const noise = (seed) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
const pageKey = () => {
  const p = location.pathname.split("/").pop();
  return !p || p === "" ? "index.html" : p;
};

/* a per-page seed, so two pages with the same band rhythm do not get the same
   words in the same order: the vocabulary and the phases shift page by page */
const PAGE_SEED = {
  "index.html": 1, "about.html": 2, "work.html": 3, "digital-marketing.html": 4,
  "content-creation.html": 5, "it-solutions.html": 6, "process.html": 7, "contact.html": 8
}[pageKey()] || 0;

/* ---------- the plan builder (build time only, never shipped) ----------
   Measures the real layout, then draws the field band by band: quota split
   between the top breathing space, the bottom breathing space, the side
   gutters and the interior gaps, so the composition is balanced on purpose. */

const CONTENT_SEL = [
  "h1", "h2", "h3", "h4", "p", "li", "dt", "dd", "blockquote", "figcaption",
  "img", "svg", "figure", "button", "a", "input", "textarea", "select", "label",
  ".btn", ".spec > div", ".spec-grid > div", ".pillar-row", ".handoff-panel",
  ".proof-card", ".quote-card", ".principle", ".step", ".next-pillar",
  ".case-head", ".case-meta", ".case-body", ".case-results", ".footer-brand",
  ".footer-col", ".footer-bottom", ".cta-actions", ".stage", ".hero-copy",
  ".section-head", ".statement", ".contact-form", ".shot"
].join(",");

const DECOR = ".ambient, .grid-lines, .glow, .progress, .skip-link, .ticker, .pixel-mark, .big-num, .brand, .menu-btn, .nav, .shot-cap";

const bandLabel = (band, i) => {
  if (band.classList.contains("hero")) return "hero";
  if (band.classList.contains("page-hero")) return "page hero";
  if (band.classList.contains("site-footer")) return "footer";
  const ey = band.querySelector(".eyebrow");
  const num = ey && ey.querySelector(".num");
  return "band " + (num ? num.textContent.trim() : i + 1);
};

const planBand = (band, bi, narrow) => {
  const h = band.offsetHeight;
  const w = band.offsetWidth;
  const base = band.getBoundingClientRect();
  const blocks = [];
  $$(CONTENT_SEL, band).forEach((el) => {
    if (el.closest(DECOR)) return;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    blocks.push({ l: r.left - base.left, t: r.top - base.top, r: r.right - base.left, b: r.bottom - base.top });
  });
  const topEdge = blocks.length ? Math.min(...blocks.map((q) => q.t)) : h;
  const botEdge = blocks.length ? Math.max(...blocks.map((q) => q.b)) : 0;

  const placed = [];
  const fits = (cx, cy, bw, bh, pad) => {
    const l = cx - bw / 2 - pad;
    const r = cx + bw / 2 + pad;
    const t = cy - bh / 2 - pad;
    const b = cy + bh / 2 + pad;
    if (l < 3 || r > w - 3 || t < 3 || b > h - 3) return false;
    for (const q of blocks) if (r > q.l && l < q.r && b > q.t && t < q.b) return false;
    for (const q of placed) if (r > q.l && l < q.r && b > q.t && t < q.b) return false;
    return true;
  };
  const take = (cx, cy, bw, bh, pad) =>
    placed.push({ l: cx - bw / 2 - pad, r: cx + bw / 2 + pad, t: cy - bh / 2 - pad, b: cy + bh / 2 + pad });

  const pen = document.createElement("canvas").getContext("2d");
  const wordPx = narrow ? 11 : 12.5;
  pen.font = "500 " + wordPx + "px Inter, ui-sans-serif, system-ui, sans-serif";
  const tw = (t) => Math.max(26, Math.ceil(pen.measureText(t).width * 1.1));

  const dark = band.classList.contains("band-navy") || band.classList.contains("band-midnight") ||
    band.classList.contains("hero") || band.classList.contains("page-hero") || band.classList.contains("site-footer");
  const quiet = band.classList.contains("site-footer");

  /* quota: how many words this band can carry, split by zone. A tall band gets
     more; a thin strip gets none. The split leans on the breathing space and
     the gutters, which is where a word never has to fight the copy. */
  const area = w * h;
  const total = narrow
    ? Math.max(5, Math.min(13, Math.round(area / 42000)))
    : Math.max(7, Math.min(19, Math.round(area / 72000)));

  const roomTop = topEdge;
  const roomBottom = h - botEdge;
  const leftGap = blocks.length ? Math.min(...blocks.map((q) => q.l)) : w;
  const rightGap = blocks.length ? w - Math.max(...blocks.map((q) => q.r)) : w;

  const zoneWeight = [
    ["top", roomTop > 44 ? 0.34 : 0],
    ["bottom", roomBottom > 44 ? 0.3 : 0],
    ["left", leftGap > 64 ? 0.12 : 0],
    ["right", rightGap > 64 ? 0.12 : 0],
    ["inner", 0.24]
  ];
  const wsum = zoneWeight.reduce((n, z) => n + z[1], 0) || 1;

  const words = [];
  const dots = [];
  const shapes = [];
  const used = { top: 0, bottom: 0, left: 0, right: 0, inner: 0 };
  const quota = {};
  zoneWeight.forEach(([z, v]) => { quota[z] = Math.round((v / wsum) * total); });
  if (quota.inner < 2) quota.inner = 2;

  const wordAt = (i) => WORDS[(bi * 5 + i * 7 + PAGE_SEED * 3) % WORDS.length];

  /* per-band motion: the band's own speed, not one range for the whole page */
  const bandSpeed = 0.0032 + ((bi % 4) * 0.0006);
  const tone = dark ? 1 : 0.82;

  const push = (zone, cx, cy, i, pad) => {
    const word = wordAt(i + used[zone] * 3);
    const bw = tw(word);
    if (!fits(cx, cy, bw, wordPx + 6, pad)) return false;
    take(cx, cy, bw, wordPx + 6, pad);
    const depth = zone === "inner" ? 0.72 : 1;
    const a = zone === "inner" ? 0.0075 : zone === "left" || zone === "right" ? 0.016 : 0.055;
    const s = bandSpeed * (0.8 + ((i % 5) * 0.09)) * (zone === "inner" ? 0.5 : 1);
    const o = (quiet ? 0.11 : 0.12 + ((i % 4) * 0.022)) * tone * depth;
    words.push({
      t: word,
      x: +(cx / w).toFixed(4),
      y: +(cy / h).toFixed(4),
      d: zone === "inner" ? "breathe" : zone === "left" || zone === "right" ? "rise" : "cross",
      a: +a.toFixed(4),
      s: +s.toFixed(5),
      o: +o.toFixed(3),
      k: +((i * 0.37 + bi * 0.21 + PAGE_SEED * 0.13) % 1).toFixed(2)
    });
    used[zone] += 1;
    return true;
  };

  /* top and bottom breathing space: an even line of words, drift sideways */
  const line = (zone, y0, y1, n) => {
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * w + ((bi % 3) - 1) * 14 + (PAGE_SEED % 2 ? 9 : -9);
      const y = y0 + ((y1 - y0) * ((i * 0.61) % 1));
      push(zone, x, y, i, 10);
    }
  };
  if (quota.top) line("top", 12 + wordPx, Math.max(12 + wordPx, topEdge - 14), quota.top);
  if (quota.bottom) line("bottom", Math.min(h - 14, botEdge + 16), h - 12 - wordPx, quota.bottom);

  /* gutters: a vertical run on the lighter side of the band */
  const column = (zone, x, n) => {
    for (let i = 0; i < n; i++) {
      const y = ((i + 0.5) / n) * h;
      push(zone, x, y, i + 2, 8);
    }
  };
  if (quota.left) column("left", Math.max(10, leftGap * 0.5), quota.left);
  if (quota.right) column("right", Math.min(w - 10, w - rightGap * 0.5), quota.right);

  /* interior: the vertical gaps between blocks, found row by row */
  if (quota.inner) {
    const rows = [];
    for (let y = 24; y < h - 24; y += 26) {
      const blocked = blocks.some((q) => y > q.t - 8 && y < q.b + 8);
      if (!blocked) rows.push(y);
    }
    let n = 0;
    for (let i = 0; i < rows.length && n < quota.inner; i += 2) {
      const y = rows[i];
      const slots = narrow ? 2 : 3;
      for (let k = 0; k < slots && n < quota.inner; k++) {
        const x = ((k + 0.5) / slots) * w;
        if (push("inner", x, y, n + 1, 8)) n++;
      }
    }
  }

  /* brand points: a few, in the same free space, smaller and quicker */
  const dotN = narrow ? 3 : 5;
  for (let i = 0; i < dotN * 6 && dots.length < dotN; i++) {
    const x = ((i * 0.37 + 0.11) % 1) * w;
    const y = ((i * 0.23 + 0.19) % 1) * h;
    const z = 3 + (i % 4);
    if (!fits(x, y, z, z, 9)) continue;
    take(x, y, z, z, 9);
    dots.push({ x: +(x / w).toFixed(4), y: +(y / h).toFixed(4), d: i % 2 ? "breathe" : "cross",
      a: 0.006 + (i % 3) * 0.003, s: bandSpeed * 1.4, o: 0.34 + (i % 3) * 0.07, z, k: +((i * 0.29) % 1).toFixed(2) });
  }

  /* a shape or two, only where there is room for one */
  const shapeN = narrow ? 2 : 3;
  for (let i = 0; i < shapeN; i++) {
    const size = (narrow ? 26 : 34) + i * (narrow ? 10 : 18);
    const cls = ["f-ring", "f-tile", "f-play", "f-bar", "f-cursor"][(bi + i) % 5];
    let y;
    if (topEdge - size - 20 > 8 && i % 2 === 0) y = 12 + (topEdge - size - 24) * ((i * 0.6) % 1);
    else if (h - botEdge - size - 20 > 8) y = botEdge + 14 + (h - botEdge - size - 24) * ((i * 0.4) % 1);
    else y = h * (0.2 + 0.2 * i);
    const x = w * (0.08 + 0.26 * i);
    if (!fits(x + size / 2, y + size / 2, size, size, 6)) continue;
    take(x + size / 2, y + size / 2, size, size, 6);
    shapes.push({ cls, x: +(x / w).toFixed(4), y: +(y / h).toFixed(4), z: size, d: "breathe",
      a: 0.006, s: bandSpeed * 0.7, o: dark ? 0.08 : 0.07, b: i === 2 ? 1.2 : 0, r: (i - 1) * 6, k: +((i * 0.41) % 1).toFixed(2) });
  }

  return { band: bandLabel(band, bi), wide: null, narrow: null, words, dots, shapes };
};

window.__ppFloatPlan = () => {
  const narrow = innerWidth < 900;
  const out = [];
  $$(".band, .hero, .page-hero, .site-footer").forEach((band, bi) => {
    const h = band.offsetHeight;
    const w = band.offsetWidth;
    if (h < 80 || w < 240) return;
    const r = planBand(band, bi, narrow);
    out.push(r);
  });
  return { page: pageKey(), width: innerWidth, bands: out };
};


})();

/* Pixel Perfect Digital Solutions — site behaviour
   Contact details live here. Any value left empty stays hidden on the site. */

/* ==========================================================================
   DEMO CONTENT — CONTACT BLOCK
   Every value below is sample data for this demo build, not the studio's real
   details. Replace them here and they change across every page.
   Listed in DEMO-CONTENT.md at the repo root.
   ========================================================================== */

const CONFIG = {
  phone: "+91 98765 43210",                          // DEMO — example Indian mobile number
  whatsapp: "919876543210",                          // DEMO — same number, digits only
  email: "hello@pixelperfect.example",               // DEMO — .example is a reserved test domain
  address: "",                                        // DEMO — left empty: the studio does not publish a street address
  instagram: "https://www.instagram.com/pixelperfect.demo",            // DEMO
  facebook: "https://www.facebook.com/pixelperfect.demo",              // DEMO
  linkedin: "https://www.linkedin.com/company/pixel-perfect-demo"      // DEMO
};

/* ==========================================================================
   DEMO CONTENT — WORK AND TESTIMONIALS
   One object, three case studies and three testimonials. The home page reads
   the first result of each case study; the Work page reads all of it.
   Replace the text and numbers here. Keep the ids: the home cards link to
   work.html#id. Listed in DEMO-CONTENT.md at the repo root.
   ========================================================================== */

const DEMO = {
  caseStudies: [
    {
      id: "sharma-sweets",
      image: "assets/case-sharma-sweets.webp",
      imageAlt: "A shop counter with a glass display case of pastries and a coffee machine behind it",
      client: "Sharma Sweets & Namkeen",
      pillar: "Digital Marketing",
      sector: "Sweet shop and namkeen counter, two outlets",
      timeline: "Five months",
      services: ["Local SEO", "Google Business Profile", "Meta ads", "Monthly reporting"],
      line: "A forty-year-old shop that only regulars could find.",
      problem: "Sharma Sweets has stood on the same lane for forty years. Two counters, a queue every winter, and almost nothing online. On Google it was a pin with the wrong closing time, four photos and eleven reviews, so anyone new to the area walked into a newer shop two lanes away.",
      done: [
        "Rebuilt the Google Business Profile for both counters: correct hours, categories, sixty photos and a reply on every review.",
        "A one-page site with the locality, the sweets and directions, written the way people search here.",
        "A festival ad calendar on Meta, with a budget the owner approved before each run."
      ],
      results: [
        { value: "190", label: "calls a month from Google Maps, up from 40" },
        { value: "4.7", label: "average rating across 210 reviews" },
        { value: "₹6,000", label: "ad budget a month, never crossed" }
      ]
    },
    {
      id: "vardhman-interiors",
      image: "assets/case-vardhman-interiors.webp",
      imageAlt: "A finished modular kitchen in white, with a tiled backsplash and a stainless steel fridge",
      client: "Vardhman Interiors",
      pillar: "Content Creation",
      sector: "Modular kitchens and interior fit-outs",
      timeline: "Six weeks",
      services: ["Photography", "Reels", "Brand design"],
      line: "Good work that phone photos made look ordinary.",
      problem: "Every finished kitchen lived on the owner's phone. Shot at night under yellow bulbs, next to a reel that was only a slideshow. A client could not tell a four-lakh kitchen from a forty-thousand one, and the studio was losing quotes to firms with worse work and better photos.",
      done: [
        "One shoot day per project, three projects, daylight and a wide lens, shot to a list agreed with the owner.",
        "Six reels a month: a walk-through, a before-and-after and one material explainer, each cut to twenty-two seconds with Hindi captions.",
        "A price-card and colour template, so the feed reads as one studio."
      ],
      results: [
        { value: "2.1 lakh", label: "views on the walk-through reel" },
        { value: "46", label: "enquiries in six weeks, 31 of them from reels" },
        { value: "9", label: "site visits booked in the same period" }
      ]
    },
    {
      id: "kaushal-coaching",
      image: "assets/case-kaushal-coaching.webp",
      imageAlt: "A teacher at a blackboard in front of students at their desks",
      client: "Kaushal Coaching Classes",
      pillar: "IT Solutions",
      sector: "Coaching centre for classes 9 to 12, 380 students",
      timeline: "Nine weeks",
      services: ["Website", "Web application", "Support"],
      line: "Admissions and fees ran on a paper register and WhatsApp.",
      problem: "Every admission meant a form filled by hand, a receipt written into a register and a photo of it sent on WhatsApp. By July two registers disagreed about who had paid, and the owner spent the evening before each test series calling parents about dues.",
      done: [
        "A five-page site: timetable, faculty, results and one admission form that works on a phone.",
        "A small admission and fee app: student record, receipt, dues list and a WhatsApp reminder, Hindi first.",
        "Training for two staff and a handover video, so the centre runs it without us."
      ],
      results: [
        { value: "420", label: "admissions handled in one season, no paper register" },
        { value: "0", label: "receipts lost or written twice" },
        { value: "1 day", label: "from enquiry to confirmed seat, down from four" }
      ]
    }
  ],
  testimonials: [
    {
      quote: "We thought marketing was for the big shops. Now the phone rings with people who found us on Maps.",
      name: "Rohit Sharma",
      business: "Sharma Sweets & Namkeen",
    },
    {
      quote: "They shot our work the way a customer walks through it. The reels do the selling now.",
      name: "Anita Agarwal",
      business: "Vardhman Interiors",
    },
    {
      quote: "Admissions used to live in a register and in my head. This season it ran on one screen.",
      name: "Kaushal Yadav",
      business: "Kaushal Coaching Classes",
    }
  ]
};

const root = document.documentElement;
root.classList.add("js");

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ---------- demo content: render case studies and testimonials ---------- */

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const arrow = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6"/></svg>';

/* home page: three proof cards */
const proofGrid = $("#proof-grid");
if (proofGrid) {
  proofGrid.innerHTML = DEMO.caseStudies.map((c, i) => `
      <article class="proof-card reveal" style="--d:${i * 100}ms">
        <span class="tag">${esc(c.pillar)}</span>
        <div>
          <h3>${esc(c.client)}</h3>
          <p>${esc(c.line)}</p>
          <p class="proof-result"><strong>${esc(c.results[0].value)}</strong>${esc(c.results[0].label)}</p>
        </div>
        <a class="link-arrow proof-link" href="work.html#${esc(c.id)}">Read the case study ${arrow}</a>
      </article>`).join("");
}

/* home page: three testimonials */
const quoteGrid = $("#quotes");
if (quoteGrid) {
  quoteGrid.innerHTML = DEMO.testimonials.map((t, i) => `
      <figure class="quote-card reveal" style="--d:${i * 100}ms">
        <blockquote><p>"${esc(t.quote)}"</p></blockquote>
        <figcaption><span class="q-name">${esc(t.name)}</span><span class="q-meta">${esc(t.business)}</span></figcaption>
      </figure>`).join("");
}

/* work page: the full case studies */
const caseWrap = $("#case-studies");
if (caseWrap) {
  caseWrap.innerHTML = DEMO.caseStudies.map((c, i) => `
    <section class="band ${i % 2 ? "band-soft" : "band-paper"}" id="${esc(c.id)}">
      <div class="wrap">
        <div class="case-head">
          <div>
            <p class="eyebrow"><span class="num">0${i + 1}</span> ${esc(c.pillar)}</p>
            <h2 class="h2">${esc(c.client)}</h2>
            <p class="lead">${esc(c.line)}</p>
          </div>
          <dl class="case-meta">
            <div><dt>Sector</dt><dd>${esc(c.sector)}</dd></div>
            <div><dt>Services</dt><dd>${esc(c.services.join(", "))}</dd></div>
            <div><dt>Timeline</dt><dd>${esc(c.timeline)}</dd></div>
          </dl>
        </div>
        <figure class="shot shot-case">
          <img src="${esc(c.image)}" alt="${esc(c.imageAlt)}" width="1600" height="686" loading="lazy" decoding="async">
          <figcaption class="shot-cap"><span>Reference image</span>Not the client's premises.</figcaption>
        </figure>
        <div class="case-body">
          <div class="case-col reveal">
            <h3 class="case-h">The problem</h3>
            <p>${esc(c.problem)}</p>
          </div>
          <div class="case-col reveal" style="--d:120ms">
            <h3 class="case-h">What we did</h3>
            <ul class="case-list">${c.done.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
          </div>
        </div>
        <div class="case-results">
          ${c.results.map((r, j) => `<div class="case-result reveal" style="--d:${j * 100}ms"><strong>${esc(r.value)}</strong><span>${esc(r.label)}</span></div>`).join("")}
        </div>
      </div>
    </section>`).join("");
}

/* ==========================================================================
   AMBIENT LAYER — a field of the studio's own words, always moving
   One idea on every page: the vocabulary of the work (Meta Ads, SEO, Reels,
   Shopify, Next.js, Figma, GA4...) drifts in the background, small, quiet and
   scattered across the whole band, with a few brand-coloured points and the
   occasional shape among them. Words sit in groups; each group drifts on its
   own line at its own speed, so the field never moves in lockstep. Nothing
   stops when the page stops scrolling.
   Styles: the .ambient block at the end of styles.css.
   ========================================================================== */

const CALM = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* the studio's vocabulary: what the work is actually made of */
const WORDS = [
  "Meta Ads", "Google Ads", "SEO", "Reels", "Landing Page", "Shopify",
  "WordPress", "Next.js", "React", "Figma", "Canva", "GA4", "WhatsApp API",
  "Framer", "Zapier", "Copywriting", "Brand Kit", "Analytics"
];

/* the occasional larger shape, from the same world */
const FRAGMENTS = [
  { cls: "f-bar", html: "<i></i><i></i><i></i><i></i>" },
  { cls: "f-play", html: "<i></i>" },
  { cls: "f-tile", html: "<i></i><i></i><i></i><i></i>" },
  { cls: "f-ring", html: "" },
  { cls: "f-cursor", html: "" }
];

/* deterministic, so a band looks the same on every visit */
const noise = (seed) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
const lerp = (a, b, t) => a + (b - a) * t;

/* depth: 0 far, 1 mid, 2 near. size in px, speed in px per second */
const DEPTH = [
  { size: [13, 32], speed: [7, 12], alpha: [.07, .10], blur: 1.6 },
  { size: [26, 62], speed: [14, 22], alpha: [.10, .14], blur: .5 },
  { size: [56, 116], speed: [24, 40], alpha: [.13, .18], blur: 0 }
];

/* ==========================================================================
   THE FLOATING LAYER
   A designed field, not a generated one. Every word on every band of every
   page is written down in FLOAT_PLAN: where it sits (a fraction of its band),
   which way it travels, how far, how fast and how dim. This file only renders
   that plan; nothing is placed or timed at runtime. The plan was drawn against
   the real layout at 1440 and at 390, and FLOATING-LAYER.md at the repo root
   carries the same table in readable form, band by band, with the reasoning.
   ========================================================================== */

/* page key → one entry per band, in document order. Each band carries a `wide`
   set (desktop) and a `narrow` set (phone); a word is
   { t: text, x, y, d: cross|rise|breathe, a: amplitude as a fraction of the
   band width, s: speed as a fraction of the band width per second,
   o: opacity, k: 0..1 phase offset so nothing starts together }. */
const FLOAT_PLAN = /*PLAN*/{}/*ENDPLAN*/;

const SHAPE_HTML = {
  "f-bar": "<i></i><i></i><i></i><i></i>",
  "f-play": "<i></i>",
  "f-tile": "<i></i><i></i><i></i><i></i>",
  "f-ring": "",
  "f-cursor": ""
};

const pageKey = () => {
  const p = location.pathname.split("/").pop();
  return !p || p === "" ? "index.html" : p;
};

const renderFloatLayer = () => {
  $$(".ambient").forEach((el) => el.remove());
  const narrow = innerWidth < 900;
  const set = narrow ? "narrow" : "wide";
  const page = FLOAT_PLAN[pageKey()];
  if (!page) return;

  $$(".band, .hero, .page-hero, .site-footer").forEach((band, bi) => {
    const entry = page[bi];
    if (!entry) return;
    const spec = entry[set];
    if (!spec || !spec.words || !spec.words.length) return;
    const h = band.offsetHeight;
    const w = band.offsetWidth;
    if (h < 80 || w < 240) return;

    const layer = document.createElement("div");
    layer.className = "ambient";
    layer.setAttribute("aria-hidden", "true");
    layer.style.setProperty("--h", h + "px");
    layer.style.setProperty("--w", w + "px");
    /* the drifting point field: its own grain and speed on every band, and
       alternating direction so no two bands march together */
    layer.style.setProperty("--dust", Math.round(38 + noise(bi + 2) * 26) + "px");
    layer.style.setProperty("--dust-dur", Math.round(70 + noise(bi + 6) * 60) + "s");
    if (bi % 2) layer.classList.add("is-alt");

    const place = (el, f) => {
      const amp = Math.max(3, f.a * w);
      const dur = Math.max(9, (2 * amp) / Math.max(0.35, f.s * w));
      el.style.setProperty("--x", (f.x * 100).toFixed(2) + "%");
      el.style.setProperty("--y", (f.y * 100).toFixed(2) + "%");
      el.style.setProperty("--o", f.o.toFixed(3));
      el.style.setProperty("--amp", amp.toFixed(1) + "px");
      el.style.setProperty("--dur", dur.toFixed(1) + "s");
      el.style.setProperty("--delay", (-f.k * dur).toFixed(1) + "s");
    };

    spec.words.forEach((f) => {
      const el = document.createElement("span");
      el.className = "amb-word";
      el.dataset.dir = f.d;
      el.textContent = f.t;
      place(el, f);
      layer.appendChild(el);
    });

    (spec.dots || []).forEach((f) => {
      const el = document.createElement("span");
      el.className = "amb-dot";
      el.style.setProperty("--s", f.z.toFixed(1) + "px");
      el.dataset.dir = f.d;
      place(el, f);
      layer.appendChild(el);
    });

    (spec.shapes || []).forEach((f) => {
      const el = document.createElement("span");
      el.className = "amb " + f.cls;
      el.innerHTML = SHAPE_HTML[f.cls] || "";
      const amp = Math.max(6, f.a * w);
      const dur = Math.max(14, (2 * amp) / Math.max(0.35, f.s * w));
      el.style.setProperty("--x", (f.x * 100).toFixed(2) + "%");
      el.style.setProperty("--y", (f.y * 100).toFixed(2) + "%");
      el.style.setProperty("--s", Math.round(f.z) + "px");
      el.style.setProperty("--o", f.o.toFixed(3));
      el.style.setProperty("--blur", (f.b || 0) + "px");
      el.style.setProperty("--rot", f.r.toFixed(1) + "deg");
      el.style.setProperty("--rot2", (f.r * 0.7).toFixed(1) + "deg");
      el.style.setProperty("--dur", dur.toFixed(1) + "s");
      el.style.setProperty("--delay", (-f.k * dur).toFixed(1) + "s");
      el.style.setProperty("--drift", amp.toFixed(1) + "px");
      el.classList.add(f.d === "cross" ? "is-cross" : "is-breathe");
      if (f.d === "cross") {
        el.style.setProperty("--dy", "0px");
        if (f.k > 0.5) el.classList.add("is-rev");
      }
      layer.appendChild(el);
    });

    band.appendChild(layer);
  });
};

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

  const wordAt = (i) => WORDS[(bi * 5 + i * 7) % WORDS.length];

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
      k: +((i * 0.37 + bi * 0.21) % 1).toFixed(2)
    });
    used[zone] += 1;
    return true;
  };

  /* top and bottom breathing space: an even line of words, drift sideways */
  const line = (zone, y0, y1, n) => {
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * w + ((bi % 3) - 1) * 14;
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

/* scroll parallax: each ambient layer drifts a few pixels against the page */
const parallax = [];
const measureParallax = () => {
  parallax.length = 0;
  $$(".ambient").forEach((el) => {
    const host = el.parentElement;
    parallax.push({ el, top: host.getBoundingClientRect().top + window.scrollY });
  });
};
const driftParallax = () => {
  if (CALM) return;
  const y = window.scrollY || 0;
  const vh = window.innerHeight;
  parallax.forEach((p) => {
    const rel = y - p.top;
    if (rel < -vh || rel > vh * 2) return;
    const shift = Math.max(-18, Math.min(18, rel * 0.045));
    p.el.style.setProperty("--par", shift.toFixed(1) + "px");
  });
};

/* ---------- header: stuck state + reading progress ---------- */

const header = $(".site-header");
const progress = $(".progress i");

const onScroll = () => {
  const y = window.scrollY || 0;
  if (header) header.classList.toggle("is-stuck", y > 24);
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? Math.min(1, y / max) * 100 : 0) + "%";
  }
  if (glow) {
    const shift = Math.max(0, Math.min(120, y * 0.12));
    glow.style.transform = "translate3d(0, " + shift.toFixed(1) + "px, 0)";
  }
  driftParallax();
};

let scrollQueued = false;
const onScrollQueued = () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    onScroll();
    scrollQueued = false;
  });
};

const glow = $(".hero .glow, .page-hero .glow");

/* the ambient layers are measured from each band, so they are built once the
   bands have a height, then rebuilt when that height changes */
renderFloatLayer();
measureParallax();
addEventListener("scroll", onScrollQueued, { passive: true });

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => { renderFloatLayer(); measureParallax(); });
}

let ambientTimer = 0;
let lastWidth = innerWidth;
addEventListener("resize", () => {
  if (Math.abs(innerWidth - lastWidth) < 40) return;
  lastWidth = innerWidth;
  clearTimeout(ambientTimer);
  ambientTimer = setTimeout(() => { renderFloatLayer(); measureParallax(); }, 350);
}, { passive: true });
addEventListener("resize", () => { measureParallax(); onScroll(); });
addEventListener("load", measureParallax);
onScroll();

/* ---------- mobile menu ---------- */

const menuBtn = $(".menu-btn");
const nav = $("#nav");

if (menuBtn && nav) {
  const setMenu = (open, returnFocus) => {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
    if (!open && returnFocus) menuBtn.focus();
  };

  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) setMenu(false, true);
  });
  const desktop = matchMedia("(min-width: 981px)");
  desktop.addEventListener("change", (e) => { if (e.matches) setMenu(false); });
}

/* ---------- hero entrance ---------- */

const hero = $(".hero, .page-hero");
if (hero) requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add("is-in")));

/* ---------- reveal on scroll ---------- */

const items = $$(".reveal, .shutter");
if ("IntersectionObserver" in window && items.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });

  items.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      el.classList.add("in");
    } else {
      io.observe(el);
    }
  });
} else {
  items.forEach((el) => el.classList.add("in"));
}

/* ---------- contact details ---------- */

const details = [
  CONFIG.phone && [CONFIG.phone, "tel:" + CONFIG.phone.replace(/[^\d+]/g, "")],
  CONFIG.whatsapp && ["WhatsApp", "https://wa.me/" + CONFIG.whatsapp],
  CONFIG.email && [CONFIG.email, "mailto:" + CONFIG.email],
  CONFIG.address && [CONFIG.address],
  CONFIG.instagram && ["Instagram", CONFIG.instagram],
  CONFIG.facebook && ["Facebook", CONFIG.facebook],
  CONFIG.linkedin && ["LinkedIn", CONFIG.linkedin]
].filter(Boolean);

$$("[data-contact]").forEach((list) => {
  list.hidden = !details.length;
  details.forEach(([text, href]) => {
    const li = document.createElement("li");
    if (href) {
      const a = document.createElement("a");
      a.textContent = text;
      a.href = href;
      if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
      li.append(a);
    } else {
      li.textContent = text;
    }
    list.append(li);
  });
});
$$("[data-contact-empty]").forEach((el) => { el.hidden = details.length > 0; });

/* ---------- project brief form ---------- */

const form = $("form[data-brief]");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const rows = [...new FormData(form)].map(([key, value]) => key + ": " + value);
    const text = "Project brief — Pixel Perfect Digital Solutions\n\n" + rows.join("\n");

    const out = $("#out");
    const area = out.querySelector("textarea");
    const actions = out.querySelector(".actions");
    area.value = text;
    actions.textContent = "";

    if (CONFIG.whatsapp) {
      const wa = document.createElement("a");
      wa.className = "btn";
      wa.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
      wa.textContent = "Send on WhatsApp";
      actions.append(wa);
    }
    if (CONFIG.email) {
      const mail = document.createElement("a");
      mail.className = "btn";
      mail.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Project brief") + "&body=" + encodeURIComponent(text);
      mail.textContent = "Send by email";
      actions.append(mail);
    }
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "btn";
    copy.textContent = "Copy brief";
    copy.addEventListener("click", () => {
      const done = () => { copy.textContent = "Copied"; setTimeout(() => { copy.textContent = "Copy brief"; }, 2200); };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(done, () => { area.select(); done(); });
      } else {
        area.select();
        done();
      }
    });
    actions.append(copy);

    out.querySelector('[role="status"]').textContent = details.length
      ? "Your brief is ready. Choose how you would like to send it."
      : "Your brief is ready but not sent yet. Copy it and share it with the studio.";
    out.hidden = false;
    out.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

/* ---------- year ---------- */

$$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

/* ---------- hero stage: three vendors, one studio ---------- */

const stage = $("#stage");
if (stage) {
  const toggle = stage.querySelector(".stage-toggle");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = 0;

  const setSplit = (split) => {
    stage.classList.toggle("is-split", split);
    if (toggle) toggle.textContent = split ? "Bring it into one studio" : "See it with three vendors";
  };

  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      clearTimeout(timer);
      setSplit(!stage.classList.contains("is-split"));
    });
  }

  if (!calm) {
    setSplit(true);
    const stageFrames = stage.querySelector(".stage-frames");
    if ("IntersectionObserver" in window && stageFrames) {
      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = setTimeout(() => setSplit(false), 1500);
      }, { threshold: 0.45 });
      io.observe(stageFrames);
    } else {
      setSplit(false);
    }
  }
}

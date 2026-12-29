/* Pixel Perfect Digital Solutions — site behaviour
   Contact details live here. Any value left empty stays hidden on the site. */

/* ==========================================================================
   SITE CONTACT DETAILS + DEMO CONTACTS
   The phone and WhatsApp values below are the studio's public contact number.
   Other values remain sample data. Replace them here to change every page.
   Listed in DEMO-CONTENT.md at the repo root.
   ========================================================================== */

const CONFIG = {
  phone: "9628279454",                               // Public display number
  phoneHref: "tel:+919628279454",                    // International dial target
  whatsapp: "919628279454",                          // WhatsApp target, digits only
  email: "",                                         // Awaiting the studio's real address (placeholder .example removed)
  address: "",                                        // DEMO — left empty: the studio does not publish a street address
  instagram: "",                                      // Awaiting the real handle
  facebook: "",                                       // Awaiting the real page
  linkedin: ""                                        // Awaiting the real page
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
const FLOAT_PLAN = window.FLOAT_PLAN || {};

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

/* a jump (an anchor link, a restored scroll position) can carry the page past
   a heading without the observer ever seeing it cross the viewport, which
   leaves it clipped shut. Anything at or above the fold is revealed on scroll,
   so a heading is never left invisible. */
if (items.length) {
  let revealQueued = false;
  const revealPassed = () => {
    items.forEach((el) => {
      if (el.classList.contains("in")) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add("in");
    });
  };
  addEventListener("scroll", () => {
    if (revealQueued) return;
    revealQueued = true;
    requestAnimationFrame(() => { revealQueued = false; revealPassed(); });
  }, { passive: true });
  addEventListener("load", revealPassed);
}

/* ---------- contact details ---------- */

const details = [
  CONFIG.phone && [CONFIG.phone, CONFIG.phoneHref],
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

/* ---------- size-tiered metallic headings ---------- */
/* Use the rendered --t-h2 token as the cutoff, not a hand-maintained list of
   selectors. This picks up the hero display and every heading at or above
   the largest section-heading tier, while leaving small card titles alone. */
(() => {
  const selector = 'h1, h2, h3, h4, h5, h6, [role="heading"]';
  let frame = 0;

  function markByRenderedSize() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;visibility:hidden;font-size:var(--t-h2)';
      document.documentElement.append(probe);
      const cutoff = parseFloat(getComputedStyle(probe).fontSize);
      probe.remove();

      document.querySelectorAll(selector).forEach((heading) => {
        const renderedSize = parseFloat(getComputedStyle(heading).fontSize);
        heading.classList.toggle('metallic-heading', renderedSize >= cutoff - 0.5);
      });
    });
  }

  markByRenderedSize();
  window.addEventListener('resize', markByRenderedSize, { passive: true });
  new MutationObserver((records) => {
    if (records.some((record) => record.addedNodes.length || record.removedNodes.length)) {
      markByRenderedSize();
    }
  }).observe(document.body, { childList: true, subtree: true });
})();

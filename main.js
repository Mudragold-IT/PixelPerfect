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
  address: "204, Second Floor, Golghar Crossing, Gorakhpur, Uttar Pradesh 273001", // DEMO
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
      client: "Sharma Sweets & Namkeen",
      pillar: "Digital Marketing",
      sector: "Sweet shop and namkeen counter, two outlets",
      city: "Gorakhpur",
      timeline: "Five months",
      services: ["Local SEO", "Google Business Profile", "Meta ads", "Monthly reporting"],
      line: "A forty-year-old shop that only regulars could find.",
      problem: "Sharma Sweets has stood on the same lane in Gorakhpur for forty years. Two counters, a queue every winter, and almost nothing online. On Google it was a pin with the wrong closing time, four photos and eleven reviews, so anyone new to the area walked into a newer shop two lanes away.",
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
      client: "Vardhman Interiors",
      pillar: "Content Creation",
      sector: "Modular kitchens and interior fit-outs",
      city: "Lucknow",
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
      client: "Kaushal Coaching Classes",
      pillar: "IT Solutions",
      sector: "Coaching centre for classes 9 to 12, 380 students",
      city: "Gorakhpur",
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
      city: "Gorakhpur"
    },
    {
      quote: "They shot our work the way a customer walks through it. The reels do the selling now.",
      name: "Anita Agarwal",
      business: "Vardhman Interiors",
      city: "Lucknow"
    },
    {
      quote: "Admissions used to live in a register and in my head. This season it ran on one screen.",
      name: "Kaushal Yadav",
      business: "Kaushal Coaching Classes",
      city: "Gorakhpur"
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
        <figcaption><span class="q-name">${esc(t.name)}</span><span class="q-meta">${esc(t.business)} · ${esc(t.city)}</span></figcaption>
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
            <div><dt>City</dt><dd>${esc(c.city)}</dd></div>
            <div><dt>Services</dt><dd>${esc(c.services.join(", "))}</dd></div>
            <div><dt>Timeline</dt><dd>${esc(c.timeline)}</dd></div>
          </dl>
        </div>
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
   AMBIENT LAYER — ghost fragments of the work
   One idea, used on every page: the studio's own materials float behind the
   content, very faint, in the quiet top and bottom margins of each band.
   Eight fragment types, three depths. Never behind body copy.
   Styles: the .ambient block at the end of styles.css.
   ========================================================================== */

const FRAGMENTS = [
  { cls: "f-type", html: "Aa" },
  { cls: "f-num", html: "+18%" },
  { cls: "f-chip", html: "Reel" },
  { cls: "f-code", html: "&lt;/&gt;" },
  { cls: "f-bar", html: "<i></i><i></i><i></i>" },
  { cls: "f-play", html: "<i></i>" },
  { cls: "f-tile", html: "<i></i><i></i><i></i>" },
  { cls: "f-ring", html: "" }
];

/* deterministic, so a band looks the same on every page load and every visit */
const noise = (seed) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/* depth 0 = far (small, faint, slow, softer), 2 = near */
const DEPTH = [
  { size: .72, alpha: .55, dur: [104, 132], blur: 1.1 },
  { size: 1, alpha: 1, dur: [76, 100], blur: .5 },
  { size: 1.18, alpha: 1.25, dur: [58, 78], blur: .2 }
];

/* quiet slots: the top and bottom padding of a band, never the middle */
const SLOTS = [
  { x: "2.5vw", y: "40px", size: 60, depth: 2 },
  { x: "calc(100% - 17vw)", y: "50px", size: 44, depth: 1 },
  { x: "5vw", y: "calc(100% - 124px)", size: 52, depth: 1 },
  { x: "calc(100% - 12vw)", y: "calc(100% - 104px)", size: 36, depth: 0 },
  { x: "46vw", y: "34px", size: 30, depth: 0 }
];

const bands = $$(".band, .hero, .page-hero, .site-footer");
bands.forEach((band, bi) => {
  const tight = band.classList.contains("band-tight");
  const count = tight ? 3 : 5;
  const layer = document.createElement("div");
  layer.className = "ambient";
  layer.setAttribute("aria-hidden", "true");

  /* the footer's top-left corner is the logo, so it starts one slot over */
  const order = band.classList.contains("site-footer") ? [1, 2, 3, 4, 0] : [0, 1, 2, 3, 4];

  for (let i = 0; i < count; i++) {
    const slot = SLOTS[order[i]];
    const d = DEPTH[slot.depth];
    const f = FRAGMENTS[(bi * 3 + i * 5) % FRAGMENTS.length];
    const seed = bi * 11 + i * 7 + 1;
    const el = document.createElement("span");
    el.className = "amb " + f.cls;
    el.innerHTML = f.html;
    el.style.setProperty("--x", slot.x);
    el.style.setProperty("--y", slot.y);
    el.style.setProperty("--s", Math.round(slot.size * d.size) + "px");
    el.style.setProperty("--o", (0.095 * d.alpha + noise(seed) * 0.03).toFixed(3));
    el.style.setProperty("--blur", d.blur + "px");
    el.style.setProperty("--dur", Math.round(d.dur[0] + noise(seed + 3) * (d.dur[1] - d.dur[0])) + "s");
    el.style.setProperty("--delay", "-" + Math.round(noise(seed + 5) * 40) + "s");
    el.style.setProperty("--dx", Math.round((noise(seed + 7) - .5) * 34) + "px");
    el.style.setProperty("--dy", Math.round((noise(seed + 9) - .5) * 40) + "px");
    el.style.setProperty("--rot", ((noise(seed + 11) - .5) * 8).toFixed(1) + "deg");
    el.style.setProperty("--rot2", ((noise(seed + 13) - .5) * 5).toFixed(1) + "deg");
    layer.appendChild(el);
  }

  band.appendChild(layer);
});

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
measureParallax();
addEventListener("scroll", onScrollQueued, { passive: true });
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

# Demo content and contact details

Any remaining sample content is listed here. It all lives in one file, **`main.js`**, in two blocks:

- `CONFIG` — the public phone and WhatsApp number, plus other contact fields, used in the footer and on the contact page.
- `DEMO` — three case studies and three testimonials, used on the home page and on `work.html`.

The public phone number is defined in `CONFIG`; do not duplicate it in page files. The case studies and testimonials are examples.

Line numbers match the current source and may drift; search by field name.

## 1. Contact details — `main.js`, `CONFIG` block

| Item | Value in site | Line |
| --- | --- | --- |
| Phone (shown in the footer and contact page, `tel:` link) | 9628279454 (display); `tel:+919628279454` | 12–13 |
| WhatsApp (digits only, used by the brief form) | 919628279454 | 14 |
| Email (footer, contact page, brief form) | hello@pixelperfect.example | 15 |
| Address (contact page) | empty by choice — the studio does not publish a street address; set one in main.js:16 if it should appear | 16 |
| Instagram | https://www.instagram.com/pixelperfect.demo | 17 |
| Facebook | https://www.facebook.com/pixelperfect.demo | 18 |
| LinkedIn | https://www.linkedin.com/company/pixel-perfect-demo | 19 |

The phone and WhatsApp values are the studio's public contact number. The email still uses `.example`, a domain reserved for tests; the other sample contact fields also need review before launch.

## 2. Case studies — `main.js`, `DEMO.caseStudies`

Three sample projects, one per pillar. Each one appears as a card on the home page (tag, client, one line, first result) and in full on `work.html` (problem, what we did, three results).

| Item | Demo value | Line |
| --- | --- | --- |
| Case study 1, client | Sharma Sweets & Namkeen | 33 |
| Case study 2, client | Vardhman Interiors | 54 |
| Case study 3, client | Kaushal Coaching Classes | 75 |

Results quoted on the site:

| Case study | Result numbers | Line |
| --- | --- | --- |
| Sharma Sweets & Namkeen | 190 calls a month (up from 40), 4.7 rating on 210 reviews, ₹6,000 monthly ad cap | 47, 48, 49 |
| Vardhman Interiors | 2.1 lakh views, 46 enquiries in six weeks, 9 site visits | 68, 69, 70 |
| Kaushal Coaching Classes | 420 admissions, 0 receipts lost, 1 day from enquiry to seat | 89, 90, 91 |

Each entry also carries the sector, city, timeline, services, the one-line summary, the problem paragraph and the three "what we did" lines, all in the same object.

The `id` of each entry (`sharma-sweets`, `vardhman-interiors`, `kaushal-coaching`) is the anchor the home page cards link to (`work.html#id`). Keep the ids if you keep three entries; if you add or remove one, the home page picks it up automatically.

## 3. Testimonials — `main.js`, `DEMO.testimonials`

| Item | Demo value | Line |
| --- | --- | --- |
| Testimonial 1 | Rohit Sharma, Sharma Sweets & Namkeen | 97 |
| Testimonial 2 | Anita Agarwal, Vardhman Interiors | 102 |
| Testimonial 3 | Kaushal Yadav, Kaushal Coaching Classes | 107 |

Each entry has `quote`, `name`, `business` and `city`.

## 4. Copy written for the demo build

The site's own copy is the real build, with two exceptions made because the sections above are samples:

- Home page, Proof section heading: "Three projects, three results." (was "We show only real work.", which would contradict sample case studies).
- The closing note on every page: "One team from brief to launch. Your brief stays yours." (was "No templates, no invented case studies.").

Once the case studies are real, those two lines can go back.

## 5. The github.io address

The site is published at `https://mudragold-it.github.io/PixelPerfect/`. That address is written into:

- `sitemap.xml` — every `<loc>`
- `robots.txt` — the `Sitemap:` line
- the `<link rel="canonical">`, `og:url`, `og:image` and `twitter:image` tags in every page's `<head>`

When the studio's own domain goes live, replace the base address in those places. `assets/og-image.png` (1200 × 630) is the share image; it carries the brand and no demo data, so it does not need replacing.

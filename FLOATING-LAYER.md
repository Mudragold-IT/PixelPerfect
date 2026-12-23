# The floating layer

Every word that drifts on the site is planned here, not generated. `float-plan.js` holds the plan as data; `main.js` only renders it. Positions are fractions of the band box, so a word keeps its place as the layout reflows.

Two sets are drawn for every band: **wide** (900px and up, measured at 1440x900) and **narrow** (below 900px, measured at 390x844). Speeds and drift below are shown in pixels at those design widths.

Motion roles:

- **cross** — travels sideways in its lane, slow and steady, in the band's top or bottom breathing space.
- **rise** — travels up and down inside a side gutter.
- **breathe** — a small orbit in a gap between blocks, barely moving, the faintest layer.

Nothing sits behind a heading, a paragraph, a button, a card, a form field or a photograph: each position was measured against the real boxes of that band, and the drift margin is part of the box.

Each page also carries its own seed, so two pages with the same band rhythm do not get the same words in the same order.

## At a glance

| Page | Bands | Words, wide | Words, narrow |
| --- | --- | --- | --- |
| index.html | 9 | 119 | 46 |
| about.html | 5 | 63 | 24 |
| work.html | 7 | 93 | 32 |
| digital-marketing.html | 6 | 60 | 22 |
| content-creation.html | 6 | 60 | 22 |
| it-solutions.html | 6 | 60 | 23 |
| process.html | 5 | 63 | 27 |
| contact.html | 3 | 39 | 15 |
| **all eight pages** | **47** | **557** | **211** |

## index.html

The home page carries the most bands, so each one holds a lighter field than a single-band page would. The words gather where the composition is open: the margin under the hero copy, the edges of the pillar strip, and the tall gaps the proof and quote cards leave between them.

### Band 1 — hero

19 words on desktop, 7 on a phone: 11 in the top margin, 8 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Reels | 4.2% | 2.4% | cross | 3.7 px/s | ±79 px | 0.12 |
| Framer | 13.3% | 11.2% | cross | 4.1 px/s | ±79 px | 0.14 |
| Shopify | 22.4% | 5.5% | cross | 4.5 px/s | ±79 px | 0.16 |
| Copywriting | 31.5% | 14.3% | cross | 4.9 px/s | ±79 px | 0.19 |
| Next.js | 40.6% | 8.7% | cross | 5.3 px/s | ±79 px | 0.12 |
| Analytics | 49.6% | 3.1% | cross | 3.7 px/s | ±79 px | 0.14 |
| Figma | 58.7% | 11.9% | cross | 4.1 px/s | ±79 px | 0.16 |
| Google Ads | 67.8% | 6.3% | cross | 4.5 px/s | ±79 px | 0.19 |
| GA4 | 76.9% | 15.0% | cross | 4.9 px/s | ±79 px | 0.12 |
| Reels | 86.0% | 9.4% | cross | 5.3 px/s | ±79 px | 0.14 |
| Framer | 95.1% | 3.8% | cross | 3.7 px/s | ±79 px | 0.16 |
| Canva | 16.7% | 2.3% | breathe | 2.0 px/s | ±11 px | 0.10 |
| SEO | 83.3% | 2.3% | breathe | 2.3 px/s | ±11 px | 0.12 |
| WhatsApp API | 50.0% | 7.4% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Landing Page | 50.0% | 12.4% | breathe | 2.7 px/s | ±11 px | 0.09 |
| Zapier | 83.3% | 67.8% | breathe | 1.8 px/s | ±11 px | 0.10 |
| WordPress | 16.7% | 72.9% | breathe | 2.0 px/s | ±11 px | 0.12 |
| Brand Kit | 50.0% | 72.9% | breathe | 2.3 px/s | ±11 px | 0.13 |
| React | 83.3% | 72.9% | breathe | 2.5 px/s | ±11 px | 0.09 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 17.5% | 5.2% | cross | 1.1 px/s | ±21 px | 0.14 |
| Figma | 42.5% | 6.5% | cross | 1.3 px/s | ±21 px | 0.19 |
| React | 67.5% | 1.8% | cross | 1.0 px/s | ±21 px | 0.14 |
| Meta Ads | 80.0% | 5.5% | cross | 1.1 px/s | ±21 px | 0.16 |
| Canva | 25.0% | 1.6% | breathe | 0.6 px/s | ±3 px | 0.10 |
| SEO | 25.0% | 61.1% | breathe | 0.6 px/s | ±3 px | 0.12 |
| WhatsApp API | 75.0% | 61.1% | breathe | 0.7 px/s | ±3 px | 0.13 |

</details>

### Band 2 — band 01

16 words on desktop, 8 on a phone: 7 in the top margin, 4 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| React | 7.8% | 2.5% | cross | 4.4 px/s | ±79 px | 0.10 |
| Meta Ads | 22.1% | 7.6% | cross | 4.9 px/s | ±79 px | 0.12 |
| Canva | 36.3% | 4.3% | cross | 5.4 px/s | ±79 px | 0.13 |
| SEO | 50.6% | 9.4% | cross | 5.9 px/s | ±79 px | 0.15 |
| WhatsApp API | 64.9% | 6.2% | cross | 6.4 px/s | ±79 px | 0.10 |
| Landing Page | 79.2% | 2.9% | cross | 4.4 px/s | ±79 px | 0.12 |
| Zapier | 93.5% | 8.0% | cross | 4.9 px/s | ±79 px | 0.13 |
| Copywriting | 25.6% | 95.4% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 42.3% | 93.2% | cross | 5.4 px/s | ±79 px | 0.13 |
| Analytics | 59.0% | 96.6% | cross | 5.9 px/s | ±79 px | 0.15 |
| Figma | 75.6% | 94.4% | cross | 6.4 px/s | ±79 px | 0.10 |
| Copywriting | 16.7% | 2.4% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Next.js | 50.0% | 2.4% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Analytics | 83.3% | 7.6% | breathe | 2.9 px/s | ±11 px | 0.11 |
| Figma | 16.7% | 31.1% | breathe | 3.2 px/s | ±11 px | 0.07 |
| Google Ads | 50.0% | 31.1% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| React | 14.8% | 1.9% | cross | 1.2 px/s | ±21 px | 0.10 |
| Meta Ads | 39.8% | 3.6% | cross | 1.3 px/s | ±21 px | 0.12 |
| Canva | 64.8% | 2.5% | cross | 1.5 px/s | ±21 px | 0.13 |
| SEO | 89.8% | 4.3% | cross | 1.6 px/s | ±21 px | 0.15 |
| Copywriting | 39.8% | 97.9% | cross | 1.3 px/s | ±21 px | 0.12 |
| Zapier | 89.8% | 98.0% | cross | 1.6 px/s | ±21 px | 0.15 |
| Copywriting | 25.0% | 31.8% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Next.js | 75.0% | 31.8% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 3 — band 02

16 words on desktop, 9 on a phone: 7 in the top margin, 4 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Framer | 8.7% | 1.4% | cross | 5.1 px/s | ±79 px | 0.10 |
| Shopify | 23.0% | 4.4% | cross | 5.6 px/s | ±79 px | 0.12 |
| Copywriting | 37.3% | 2.5% | cross | 6.2 px/s | ±79 px | 0.13 |
| Next.js | 51.6% | 5.5% | cross | 6.8 px/s | ±79 px | 0.15 |
| Analytics | 65.9% | 3.5% | cross | 7.3 px/s | ±79 px | 0.10 |
| Figma | 80.2% | 1.7% | cross | 5.1 px/s | ±79 px | 0.12 |
| Google Ads | 94.5% | 4.6% | cross | 5.6 px/s | ±79 px | 0.13 |
| SEO | 26.6% | 97.3% | cross | 5.6 px/s | ±79 px | 0.12 |
| WhatsApp API | 43.3% | 96.1% | cross | 6.2 px/s | ±79 px | 0.13 |
| Landing Page | 59.9% | 98.0% | cross | 6.8 px/s | ±79 px | 0.15 |
| Zapier | 76.6% | 96.8% | cross | 7.3 px/s | ±79 px | 0.10 |
| SEO | 16.7% | 1.4% | breathe | 2.8 px/s | ±11 px | 0.08 |
| WhatsApp API | 50.0% | 1.4% | breathe | 3.1 px/s | ±11 px | 0.10 |
| Landing Page | 16.7% | 4.4% | breathe | 3.4 px/s | ±11 px | 0.11 |
| Zapier | 83.3% | 4.4% | breathe | 3.7 px/s | ±11 px | 0.07 |
| WordPress | 16.7% | 17.9% | breathe | 2.5 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Framer | 15.9% | 1.0% | cross | 1.4 px/s | ±21 px | 0.10 |
| Shopify | 35.9% | 2.0% | cross | 1.5 px/s | ±21 px | 0.12 |
| Copywriting | 55.9% | 1.4% | cross | 1.7 px/s | ±21 px | 0.13 |
| Next.js | 75.9% | 2.3% | cross | 1.8 px/s | ±21 px | 0.15 |
| SEO | 43.4% | 98.9% | cross | 1.5 px/s | ±21 px | 0.12 |
| SEO | 25.0% | 12.6% | breathe | 0.8 px/s | ±3 px | 0.08 |
| WhatsApp API | 75.0% | 12.6% | breathe | 0.8 px/s | ±3 px | 0.10 |
| Landing Page | 25.0% | 98.8% | breathe | 0.9 px/s | ±3 px | 0.11 |
| Zapier | 75.0% | 98.8% | breathe | 1.0 px/s | ±3 px | 0.07 |

</details>

### Band 4 — band 03

13 words on desktop, 5 on a phone: 5 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 9.7% | 3.4% | cross | 5.8 px/s | ±79 px | 0.12 |
| Canva | 29.6% | 10.6% | cross | 6.4 px/s | ±79 px | 0.14 |
| SEO | 49.6% | 6.0% | cross | 7.1 px/s | ±79 px | 0.16 |
| WhatsApp API | 69.7% | 13.2% | cross | 7.7 px/s | ±79 px | 0.19 |
| Landing Page | 89.6% | 8.6% | cross | 8.4 px/s | ±79 px | 0.12 |
| Next.js | 29.6% | 93.5% | cross | 6.4 px/s | ±79 px | 0.14 |
| Analytics | 49.6% | 90.5% | cross | 7.1 px/s | ±79 px | 0.16 |
| Figma | 69.7% | 95.2% | cross | 7.7 px/s | ±79 px | 0.19 |
| Google Ads | 89.6% | 92.2% | cross | 8.4 px/s | ±79 px | 0.12 |
| Next.js | 16.7% | 3.4% | breathe | 3.2 px/s | ±11 px | 0.10 |
| Analytics | 83.3% | 3.4% | breathe | 3.5 px/s | ±11 px | 0.12 |
| Figma | 16.7% | 10.7% | breathe | 3.9 px/s | ±11 px | 0.13 |
| Google Ads | 16.7% | 36.2% | breathe | 4.2 px/s | ±11 px | 0.09 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 28.7% | 3.5% | cross | 1.7 px/s | ±21 px | 0.14 |
| Analytics | 48.7% | 2.4% | cross | 1.9 px/s | ±21 px | 0.16 |
| Figma | 68.7% | 4.1% | cross | 2.1 px/s | ±21 px | 0.19 |
| Next.js | 36.2% | 98.0% | cross | 1.7 px/s | ±21 px | 0.14 |
| WordPress | 86.2% | 98.1% | cross | 2.1 px/s | ±21 px | 0.19 |

</details>

### Band 5 — band 5

5 words on desktop, 0 on a phone: 2 in the top margin, 2 in the bottom margin, 1 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 10.6% | 3.7% | cross | 3.7 px/s | ±79 px | 0.10 |
| Landing Page | 50.6% | 3.9% | cross | 4.5 px/s | ±79 px | 0.13 |
| WhatsApp API | 38.1% | 96.0% | cross | 4.1 px/s | ±79 px | 0.12 |
| GA4 | 88.1% | 96.2% | cross | 4.9 px/s | ±79 px | 0.15 |
| WhatsApp API | 83.3% | 3.6% | breathe | 2.0 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |

</details>

### Band 6 — band 04

16 words on desktop, 7 on a phone: 7 in the top margin, 4 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 8.7% | 2.9% | cross | 4.4 px/s | ±79 px | 0.10 |
| SEO | 23.0% | 9.0% | cross | 4.9 px/s | ±79 px | 0.12 |
| WhatsApp API | 37.3% | 5.1% | cross | 5.4 px/s | ±79 px | 0.13 |
| Landing Page | 51.6% | 11.2% | cross | 5.9 px/s | ±79 px | 0.15 |
| Zapier | 65.9% | 7.3% | cross | 6.4 px/s | ±79 px | 0.10 |
| WordPress | 80.2% | 3.4% | cross | 4.4 px/s | ±79 px | 0.12 |
| Brand Kit | 94.5% | 9.5% | cross | 4.9 px/s | ±79 px | 0.13 |
| Analytics | 26.6% | 94.5% | cross | 4.9 px/s | ±79 px | 0.12 |
| Figma | 43.3% | 91.9% | cross | 5.4 px/s | ±79 px | 0.13 |
| Google Ads | 59.9% | 96.0% | cross | 5.9 px/s | ±79 px | 0.15 |
| GA4 | 76.6% | 93.3% | cross | 6.4 px/s | ±79 px | 0.10 |
| Analytics | 16.7% | 2.9% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Figma | 50.0% | 2.9% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Google Ads | 16.7% | 9.0% | breathe | 2.9 px/s | ±11 px | 0.11 |
| GA4 | 83.3% | 9.0% | breathe | 3.2 px/s | ±11 px | 0.07 |
| Reels | 16.7% | 36.9% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 15.9% | 1.6% | cross | 1.2 px/s | ±21 px | 0.10 |
| SEO | 35.9% | 3.1% | cross | 1.3 px/s | ±21 px | 0.12 |
| WhatsApp API | 55.9% | 2.1% | cross | 1.5 px/s | ±21 px | 0.13 |
| Analytics | 43.4% | 98.2% | cross | 1.3 px/s | ±21 px | 0.12 |
| Analytics | 25.0% | 19.9% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Figma | 75.0% | 19.9% | breathe | 0.7 px/s | ±3 px | 0.10 |
| Google Ads | 75.0% | 98.0% | breathe | 0.8 px/s | ±3 px | 0.11 |

</details>

### Band 7 — band 05

13 words on desktop, 4 on a phone: 5 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 9.7% | 3.6% | cross | 5.1 px/s | ±79 px | 0.10 |
| Next.js | 29.6% | 11.1% | cross | 5.6 px/s | ±79 px | 0.12 |
| Analytics | 49.6% | 6.3% | cross | 6.2 px/s | ±79 px | 0.13 |
| Figma | 69.7% | 13.8% | cross | 6.8 px/s | ±79 px | 0.15 |
| Google Ads | 89.6% | 9.0% | cross | 7.3 px/s | ±79 px | 0.10 |
| Landing Page | 29.6% | 93.2% | cross | 5.6 px/s | ±79 px | 0.12 |
| Zapier | 49.6% | 90.0% | cross | 6.2 px/s | ±79 px | 0.13 |
| WordPress | 69.7% | 95.0% | cross | 6.8 px/s | ±79 px | 0.15 |
| Brand Kit | 89.6% | 91.8% | cross | 7.3 px/s | ±79 px | 0.10 |
| Landing Page | 83.3% | 3.5% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Zapier | 16.7% | 11.1% | breathe | 3.1 px/s | ±11 px | 0.10 |
| WordPress | 16.7% | 37.8% | breathe | 3.4 px/s | ±11 px | 0.11 |
| Brand Kit | 50.0% | 37.8% | breathe | 3.7 px/s | ±11 px | 0.07 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 15.4% | 2.4% | cross | 1.4 px/s | ±21 px | 0.10 |
| Next.js | 48.7% | 4.6% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 82.0% | 3.2% | cross | 1.7 px/s | ±21 px | 0.13 |
| Landing Page | 48.7% | 97.3% | cross | 1.5 px/s | ±21 px | 0.12 |

</details>

### Band 8 — band 8

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 17.3% | 4.4% | cross | 5.8 px/s | ±79 px | 0.12 |
| WhatsApp API | 50.6% | 14.7% | cross | 6.4 px/s | ±79 px | 0.14 |
| Landing Page | 84.0% | 8.1% | cross | 7.1 px/s | ±79 px | 0.16 |
| SEO | 17.3% | 81.0% | cross | 5.8 px/s | ±79 px | 0.12 |
| WhatsApp API | 50.6% | 89.9% | cross | 6.4 px/s | ±79 px | 0.14 |
| Landing Page | 84.0% | 84.2% | cross | 7.1 px/s | ±79 px | 0.16 |
| Brand Kit | 12.2% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| Brand Kit | 87.8% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| Figma | 50.0% | 4.3% | breathe | 3.2 px/s | ±11 px | 0.10 |
| Google Ads | 16.7% | 13.6% | breathe | 3.5 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 27.3% | 5.0% | cross | 1.6 px/s | ±21 px | 0.12 |
| WhatsApp API | 77.3% | 10.8% | cross | 1.7 px/s | ±21 px | 0.14 |
| Figma | 77.3% | 92.2% | cross | 1.7 px/s | ±21 px | 0.14 |

</details>

### Band 9 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 9.9% | 4.4% | cross | 3.7 px/s | ±79 px | 0.11 |
| Analytics | 26.6% | 10.4% | cross | 4.1 px/s | ±79 px | 0.11 |
| Figma | 43.3% | 6.6% | cross | 4.5 px/s | ±79 px | 0.11 |
| Google Ads | 59.9% | 12.6% | cross | 4.9 px/s | ±79 px | 0.11 |
| GA4 | 76.6% | 8.7% | cross | 5.3 px/s | ±79 px | 0.11 |
| Reels | 93.3% | 4.9% | cross | 3.7 px/s | ±79 px | 0.11 |
| Zapier | 16.7% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.08 |
| WordPress | 50.0% | 4.3% | breathe | 2.3 px/s | ±11 px | 0.08 |
| Brand Kit | 83.3% | 4.3% | breathe | 2.5 px/s | ±11 px | 0.08 |
| React | 16.7% | 13.6% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Meta Ads | 50.0% | 13.6% | breathe | 1.8 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 14.2% | 2.2% | cross | 1.0 px/s | ±21 px | 0.11 |
| WordPress | 47.6% | 2.5% | cross | 1.2 px/s | ±21 px | 0.11 |
| Shopify | 80.9% | 2.9% | cross | 1.4 px/s | ±21 px | 0.11 |

</details>

## about.html

Five bands of mostly narrow copy columns. The field takes the top and bottom breathing space, and the wide right-hand gap that the split sections leave empty.

### Band 1 — page hero

17 words on desktop, 5 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| WordPress | 5.5% | 2.6% | cross | 3.7 px/s | ±79 px | 0.12 |
| Brand Kit | 19.8% | 11.5% | cross | 4.1 px/s | ±79 px | 0.14 |
| React | 34.1% | 5.8% | cross | 4.5 px/s | ±79 px | 0.16 |
| Meta Ads | 48.4% | 14.7% | cross | 4.9 px/s | ±79 px | 0.19 |
| Canva | 62.7% | 9.0% | cross | 5.3 px/s | ±79 px | 0.12 |
| SEO | 77.0% | 3.4% | cross | 3.7 px/s | ±79 px | 0.14 |
| WhatsApp API | 91.3% | 12.2% | cross | 4.1 px/s | ±79 px | 0.16 |
| Framer | 23.4% | 95.4% | cross | 4.1 px/s | ±79 px | 0.14 |
| Shopify | 40.1% | 93.5% | cross | 4.5 px/s | ±79 px | 0.16 |
| Copywriting | 56.7% | 96.5% | cross | 4.9 px/s | ±79 px | 0.19 |
| Next.js | 73.4% | 94.6% | cross | 5.3 px/s | ±79 px | 0.12 |
| Analytics | 90.1% | 92.6% | cross | 3.7 px/s | ±79 px | 0.14 |
| Framer | 16.7% | 2.6% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Shopify | 50.0% | 2.6% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Copywriting | 83.3% | 2.6% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Next.js | 50.0% | 8.2% | breathe | 2.7 px/s | ±11 px | 0.09 |
| Analytics | 83.3% | 8.2% | breathe | 1.8 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Framer | 44.1% | 10.5% | cross | 1.1 px/s | ±21 px | 0.14 |
| Shopify | 77.4% | 5.8% | cross | 1.2 px/s | ±21 px | 0.16 |
| Framer | 69.1% | 96.3% | cross | 1.1 px/s | ±21 px | 0.14 |
| Framer | 25.0% | 3.4% | breathe | 0.6 px/s | ±3 px | 0.10 |
| Shopify | 25.0% | 10.6% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

9 words on desktop, 5 on a phone: 3 in the top margin, 3 in the bottom margin, 1 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| GA4 | 16.0% | 5.8% | cross | 4.4 px/s | ±79 px | 0.10 |
| Reels | 49.4% | 21.5% | cross | 4.9 px/s | ±79 px | 0.12 |
| Framer | 82.7% | 11.5% | cross | 5.4 px/s | ±79 px | 0.13 |
| GA4 | 16.0% | 81.2% | cross | 4.4 px/s | ±79 px | 0.10 |
| Reels | 49.4% | 89.1% | cross | 4.9 px/s | ±79 px | 0.12 |
| Framer | 82.7% | 84.0% | cross | 5.4 px/s | ±79 px | 0.13 |
| Next.js | 95.6% | 50.0% | rise | 5.4 px/s | ±23 px | 0.13 |
| Meta Ads | 50.0% | 5.7% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Canva | 16.7% | 17.9% | breathe | 2.7 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| GA4 | 22.7% | 5.2% | cross | 1.2 px/s | ±21 px | 0.10 |
| Reels | 72.7% | 15.0% | cross | 1.3 px/s | ±21 px | 0.12 |
| Meta Ads | 72.7% | 94.2% | cross | 1.3 px/s | ±21 px | 0.12 |
| Meta Ads | 75.0% | 5.5% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Canva | 25.0% | 17.3% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 3 — band 02

16 words on desktop, 8 on a phone: 7 in the top margin, 4 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Brand Kit | 7.5% | 2.7% | cross | 5.1 px/s | ±79 px | 0.12 |
| React | 21.8% | 8.4% | cross | 5.6 px/s | ±79 px | 0.14 |
| Meta Ads | 36.1% | 4.8% | cross | 6.2 px/s | ±79 px | 0.16 |
| Canva | 50.3% | 10.4% | cross | 6.8 px/s | ±79 px | 0.19 |
| SEO | 64.6% | 6.8% | cross | 7.3 px/s | ±79 px | 0.12 |
| WhatsApp API | 78.9% | 3.2% | cross | 5.1 px/s | ±79 px | 0.14 |
| Landing Page | 93.2% | 8.8% | cross | 5.6 px/s | ±79 px | 0.16 |
| Shopify | 25.4% | 94.9% | cross | 5.6 px/s | ±79 px | 0.14 |
| Copywriting | 42.0% | 92.5% | cross | 6.2 px/s | ±79 px | 0.16 |
| Next.js | 58.7% | 96.2% | cross | 6.8 px/s | ±79 px | 0.19 |
| Analytics | 75.3% | 93.8% | cross | 7.3 px/s | ±79 px | 0.12 |
| Shopify | 16.7% | 2.7% | breathe | 2.8 px/s | ±11 px | 0.10 |
| Copywriting | 50.0% | 2.7% | breathe | 3.1 px/s | ±11 px | 0.12 |
| Next.js | 16.7% | 8.4% | breathe | 3.4 px/s | ±11 px | 0.13 |
| Analytics | 83.3% | 8.4% | breathe | 3.7 px/s | ±11 px | 0.09 |
| Figma | 16.7% | 28.6% | breathe | 2.5 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Brand Kit | 13.8% | 2.2% | cross | 1.4 px/s | ±21 px | 0.12 |
| React | 38.8% | 4.2% | cross | 1.5 px/s | ±21 px | 0.14 |
| Meta Ads | 63.8% | 2.9% | cross | 1.7 px/s | ±21 px | 0.16 |
| Canva | 88.8% | 4.9% | cross | 1.8 px/s | ±21 px | 0.19 |
| Shopify | 51.3% | 97.6% | cross | 1.5 px/s | ±21 px | 0.14 |
| Shopify | 25.0% | 26.7% | breathe | 0.8 px/s | ±3 px | 0.10 |
| Copywriting | 75.0% | 26.7% | breathe | 0.8 px/s | ±3 px | 0.12 |
| Next.js | 25.0% | 97.5% | breathe | 0.9 px/s | ±3 px | 0.13 |

</details>

### Band 4 — band 4

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Reels | 15.1% | 4.4% | cross | 5.8 px/s | ±79 px | 0.12 |
| Framer | 48.4% | 14.7% | cross | 6.4 px/s | ±79 px | 0.14 |
| Shopify | 81.7% | 8.1% | cross | 7.1 px/s | ±79 px | 0.16 |
| Reels | 15.1% | 81.0% | cross | 5.8 px/s | ±79 px | 0.12 |
| Framer | 48.4% | 89.9% | cross | 6.4 px/s | ±79 px | 0.14 |
| Shopify | 81.7% | 84.2% | cross | 7.1 px/s | ±79 px | 0.16 |
| Analytics | 12.2% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| Analytics | 87.8% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| Canva | 50.0% | 4.3% | breathe | 3.2 px/s | ±11 px | 0.10 |
| SEO | 16.7% | 13.6% | breathe | 3.5 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Reels | 19.1% | 5.0% | cross | 1.6 px/s | ±21 px | 0.12 |
| Framer | 69.1% | 10.8% | cross | 1.7 px/s | ±21 px | 0.14 |
| Canva | 69.1% | 92.2% | cross | 1.7 px/s | ±21 px | 0.14 |

</details>

### Band 5 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| React | 7.7% | 4.4% | cross | 3.7 px/s | ±79 px | 0.11 |
| Meta Ads | 24.4% | 10.4% | cross | 4.1 px/s | ±79 px | 0.11 |
| Canva | 41.0% | 6.6% | cross | 4.5 px/s | ±79 px | 0.11 |
| SEO | 57.7% | 12.6% | cross | 4.9 px/s | ±79 px | 0.11 |
| WhatsApp API | 74.4% | 8.7% | cross | 5.3 px/s | ±79 px | 0.11 |
| Landing Page | 91.0% | 4.9% | cross | 3.7 px/s | ±79 px | 0.11 |
| Copywriting | 16.7% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.08 |
| Next.js | 50.0% | 4.3% | breathe | 2.3 px/s | ±11 px | 0.08 |
| Analytics | 83.3% | 4.3% | breathe | 2.5 px/s | ±11 px | 0.08 |
| Figma | 16.7% | 13.6% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Google Ads | 50.0% | 13.6% | breathe | 1.8 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 22.7% | 3.1% | cross | 1.1 px/s | ±21 px | 0.11 |
| Reels | 72.7% | 2.9% | cross | 1.4 px/s | ±21 px | 0.11 |
| Framer | 89.4% | 2.3% | cross | 1.0 px/s | ±21 px | 0.11 |

</details>

## work.html

Case studies alternate paper and soft bands. The field sits in the margin above each case head and in the space the meta column leaves on the right, never over a case paragraph.

### Band 1 — page hero

17 words on desktop, 5 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Figma | 6.8% | 2.6% | cross | 3.7 px/s | ±79 px | 0.12 |
| Google Ads | 21.1% | 11.5% | cross | 4.1 px/s | ±79 px | 0.14 |
| GA4 | 35.4% | 5.8% | cross | 4.5 px/s | ±79 px | 0.16 |
| Reels | 49.6% | 14.7% | cross | 4.9 px/s | ±79 px | 0.19 |
| Framer | 63.9% | 9.0% | cross | 5.3 px/s | ±79 px | 0.12 |
| Shopify | 78.2% | 3.4% | cross | 3.7 px/s | ±79 px | 0.14 |
| Copywriting | 92.5% | 12.2% | cross | 4.1 px/s | ±79 px | 0.16 |
| Brand Kit | 24.6% | 95.4% | cross | 4.1 px/s | ±79 px | 0.14 |
| React | 41.3% | 93.5% | cross | 4.5 px/s | ±79 px | 0.16 |
| Meta Ads | 58.0% | 96.5% | cross | 4.9 px/s | ±79 px | 0.19 |
| Canva | 74.7% | 94.6% | cross | 5.3 px/s | ±79 px | 0.12 |
| SEO | 91.3% | 92.6% | cross | 3.7 px/s | ±79 px | 0.14 |
| Brand Kit | 16.7% | 2.6% | breathe | 2.0 px/s | ±11 px | 0.10 |
| React | 50.0% | 2.6% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Meta Ads | 50.0% | 8.2% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Canva | 83.3% | 8.2% | breathe | 2.7 px/s | ±11 px | 0.09 |
| SEO | 83.3% | 13.8% | breathe | 1.8 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Figma | 23.7% | 3.5% | cross | 1.0 px/s | ±21 px | 0.12 |
| Google Ads | 73.7% | 11.5% | cross | 1.1 px/s | ±21 px | 0.14 |
| Brand Kit | 73.7% | 95.9% | cross | 1.1 px/s | ±21 px | 0.14 |
| Brand Kit | 75.0% | 3.7% | breathe | 0.6 px/s | ±3 px | 0.10 |
| React | 25.0% | 11.7% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

17 words on desktop, 7 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Zapier | 7.8% | 1.6% | cross | 4.4 px/s | ±79 px | 0.10 |
| WordPress | 22.1% | 4.9% | cross | 4.9 px/s | ±79 px | 0.12 |
| Brand Kit | 36.3% | 2.8% | cross | 5.4 px/s | ±79 px | 0.13 |
| React | 50.6% | 6.1% | cross | 5.9 px/s | ±79 px | 0.15 |
| Meta Ads | 64.9% | 4.0% | cross | 6.4 px/s | ±79 px | 0.10 |
| Canva | 79.2% | 1.8% | cross | 4.4 px/s | ±79 px | 0.12 |
| SEO | 93.5% | 5.1% | cross | 4.9 px/s | ±79 px | 0.13 |
| Reels | 25.6% | 96.4% | cross | 4.9 px/s | ±79 px | 0.12 |
| Framer | 42.3% | 94.3% | cross | 5.4 px/s | ±79 px | 0.13 |
| Shopify | 59.0% | 97.5% | cross | 5.9 px/s | ±79 px | 0.15 |
| Copywriting | 75.6% | 95.5% | cross | 6.4 px/s | ±79 px | 0.10 |
| Next.js | 92.3% | 93.4% | cross | 4.4 px/s | ±79 px | 0.12 |
| Reels | 16.7% | 1.6% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Framer | 50.0% | 1.6% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Shopify | 83.3% | 4.9% | breathe | 2.9 px/s | ±11 px | 0.11 |
| Copywriting | 16.7% | 93.7% | breathe | 3.2 px/s | ±11 px | 0.07 |
| Next.js | 50.0% | 93.7% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Zapier | 12.3% | 1.3% | cross | 1.2 px/s | ±21 px | 0.10 |
| WordPress | 32.3% | 2.5% | cross | 1.3 px/s | ±21 px | 0.12 |
| Shopify | 72.3% | 2.9% | cross | 1.6 px/s | ±21 px | 0.15 |
| Reels | 39.8% | 98.0% | cross | 1.3 px/s | ±21 px | 0.12 |
| Framer | 64.8% | 97.2% | cross | 1.5 px/s | ±21 px | 0.13 |
| Shopify | 89.8% | 98.4% | cross | 1.6 px/s | ±21 px | 0.15 |
| Reels | 25.0% | 98.3% | breathe | 0.7 px/s | ±3 px | 0.08 |

</details>

### Band 3 — band 02

17 words on desktop, 7 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Google Ads | 8.7% | 1.6% | cross | 5.1 px/s | ±79 px | 0.10 |
| GA4 | 23.0% | 5.0% | cross | 5.6 px/s | ±79 px | 0.12 |
| Reels | 37.3% | 2.9% | cross | 6.2 px/s | ±79 px | 0.13 |
| Framer | 51.6% | 6.3% | cross | 6.8 px/s | ±79 px | 0.15 |
| Shopify | 65.9% | 4.1% | cross | 7.3 px/s | ±79 px | 0.10 |
| Copywriting | 80.2% | 1.9% | cross | 5.1 px/s | ±79 px | 0.12 |
| Next.js | 94.5% | 5.3% | cross | 5.6 px/s | ±79 px | 0.13 |
| React | 26.6% | 96.2% | cross | 5.6 px/s | ±79 px | 0.12 |
| Meta Ads | 43.3% | 94.1% | cross | 6.2 px/s | ±79 px | 0.13 |
| Canva | 59.9% | 97.4% | cross | 6.8 px/s | ±79 px | 0.15 |
| SEO | 76.6% | 95.3% | cross | 7.3 px/s | ±79 px | 0.10 |
| WhatsApp API | 93.3% | 93.2% | cross | 5.1 px/s | ±79 px | 0.12 |
| React | 16.7% | 1.6% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Meta Ads | 50.0% | 1.6% | breathe | 3.1 px/s | ±11 px | 0.10 |
| Canva | 16.7% | 5.1% | breathe | 3.4 px/s | ±11 px | 0.11 |
| SEO | 83.3% | 5.1% | breathe | 3.7 px/s | ±11 px | 0.07 |
| WhatsApp API | 16.7% | 95.1% | breathe | 2.5 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Google Ads | 15.9% | 1.4% | cross | 1.4 px/s | ±21 px | 0.10 |
| GA4 | 35.9% | 2.6% | cross | 1.5 px/s | ±21 px | 0.12 |
| Reels | 55.9% | 1.8% | cross | 1.7 px/s | ±21 px | 0.13 |
| Framer | 75.9% | 3.1% | cross | 1.8 px/s | ±21 px | 0.15 |
| React | 43.4% | 97.9% | cross | 1.5 px/s | ±21 px | 0.12 |
| Meta Ads | 68.4% | 97.1% | cross | 1.7 px/s | ±21 px | 0.13 |
| React | 25.0% | 98.1% | breathe | 0.8 px/s | ±3 px | 0.08 |

</details>

### Band 4 — band 03

17 words on desktop, 7 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| WordPress | 6.8% | 1.6% | cross | 5.8 px/s | ±79 px | 0.10 |
| Brand Kit | 21.1% | 5.0% | cross | 6.4 px/s | ±79 px | 0.12 |
| React | 35.4% | 2.8% | cross | 7.1 px/s | ±79 px | 0.13 |
| Meta Ads | 49.6% | 6.2% | cross | 7.7 px/s | ±79 px | 0.15 |
| Canva | 63.9% | 4.0% | cross | 8.4 px/s | ±79 px | 0.10 |
| SEO | 78.2% | 1.9% | cross | 5.8 px/s | ±79 px | 0.12 |
| WhatsApp API | 92.5% | 5.2% | cross | 6.4 px/s | ±79 px | 0.13 |
| Framer | 24.6% | 96.3% | cross | 6.4 px/s | ±79 px | 0.12 |
| Shopify | 41.3% | 94.2% | cross | 7.1 px/s | ±79 px | 0.13 |
| Copywriting | 58.0% | 97.5% | cross | 7.7 px/s | ±79 px | 0.15 |
| Next.js | 74.7% | 95.4% | cross | 8.4 px/s | ±79 px | 0.10 |
| Analytics | 91.3% | 93.3% | cross | 5.8 px/s | ±79 px | 0.12 |
| Framer | 16.7% | 1.6% | breathe | 3.2 px/s | ±11 px | 0.08 |
| Shopify | 50.0% | 1.6% | breathe | 3.5 px/s | ±11 px | 0.10 |
| Copywriting | 83.3% | 1.6% | breathe | 3.9 px/s | ±11 px | 0.11 |
| Next.js | 83.3% | 5.0% | breathe | 4.2 px/s | ±11 px | 0.07 |
| Analytics | 16.7% | 93.7% | breathe | 2.9 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Framer | 28.7% | 2.5% | cross | 1.7 px/s | ±21 px | 0.12 |
| Shopify | 48.7% | 1.8% | cross | 1.9 px/s | ±21 px | 0.13 |
| Copywriting | 68.7% | 3.0% | cross | 2.1 px/s | ±21 px | 0.15 |
| Next.js | 88.7% | 2.2% | cross | 2.3 px/s | ±21 px | 0.10 |
| Framer | 36.2% | 97.9% | cross | 1.7 px/s | ±21 px | 0.12 |
| Shopify | 61.2% | 97.2% | cross | 1.9 px/s | ±21 px | 0.13 |
| Copywriting | 86.2% | 98.4% | cross | 2.1 px/s | ±21 px | 0.15 |

</details>

### Band 5 — band 5

4 words on desktop, 0 on a phone: 2 in the top margin, 1 in the bottom margin, 1 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| GA4 | 17.3% | 11.9% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 84.0% | 12.8% | cross | 4.5 px/s | ±79 px | 0.16 |
| Meta Ads | 75.6% | 87.0% | cross | 4.1 px/s | ±79 px | 0.14 |
| Meta Ads | 50.0% | 11.7% | breathe | 2.0 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |

</details>

### Band 6 — band 6

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Brand Kit | 18.3% | 4.4% | cross | 4.4 px/s | ±79 px | 0.12 |
| React | 51.6% | 14.7% | cross | 4.9 px/s | ±79 px | 0.14 |
| Meta Ads | 84.9% | 8.1% | cross | 5.4 px/s | ±79 px | 0.16 |
| Brand Kit | 18.3% | 81.0% | cross | 4.4 px/s | ±79 px | 0.12 |
| React | 51.6% | 89.9% | cross | 4.9 px/s | ±79 px | 0.14 |
| Meta Ads | 84.9% | 84.2% | cross | 5.4 px/s | ±79 px | 0.16 |
| WhatsApp API | 12.2% | 50.0% | rise | 5.4 px/s | ±23 px | 0.16 |
| WhatsApp API | 87.8% | 50.0% | rise | 5.4 px/s | ±23 px | 0.16 |
| Shopify | 50.0% | 4.3% | breathe | 2.4 px/s | ±11 px | 0.10 |
| Copywriting | 16.7% | 13.6% | breathe | 2.7 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Brand Kit | 30.9% | 5.0% | cross | 1.2 px/s | ±21 px | 0.12 |
| React | 80.9% | 10.8% | cross | 1.3 px/s | ±21 px | 0.14 |
| Shopify | 80.9% | 92.2% | cross | 1.3 px/s | ±21 px | 0.14 |

</details>

### Band 7 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Reels | 8.0% | 4.4% | cross | 5.1 px/s | ±79 px | 0.11 |
| Framer | 24.6% | 10.4% | cross | 5.6 px/s | ±79 px | 0.11 |
| Shopify | 41.3% | 6.6% | cross | 6.2 px/s | ±79 px | 0.11 |
| Copywriting | 58.0% | 12.6% | cross | 6.8 px/s | ±79 px | 0.11 |
| Next.js | 74.7% | 8.7% | cross | 7.3 px/s | ±79 px | 0.11 |
| Analytics | 91.3% | 4.9% | cross | 5.1 px/s | ±79 px | 0.11 |
| Canva | 16.7% | 4.3% | breathe | 2.8 px/s | ±11 px | 0.08 |
| SEO | 50.0% | 4.3% | breathe | 3.1 px/s | ±11 px | 0.08 |
| WhatsApp API | 83.3% | 4.3% | breathe | 3.4 px/s | ±11 px | 0.08 |
| Landing Page | 16.7% | 13.6% | breathe | 3.7 px/s | ±11 px | 0.08 |
| Zapier | 50.0% | 13.6% | breathe | 2.5 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 23.7% | 3.1% | cross | 1.5 px/s | ±21 px | 0.11 |
| SEO | 40.4% | 2.5% | cross | 1.7 px/s | ±21 px | 0.11 |
| Google Ads | 73.7% | 2.9% | cross | 2.0 px/s | ±21 px | 0.11 |

</details>

## digital-marketing.html

A pillar page: hero, spec grid, split, next-pillar strip, CTA. The field leans on the hero's top margin, the outer columns of the spec grid and the open side of the CTA.

### Band 1 — page hero

14 words on desktop, 5 on a phone: 6 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| WhatsApp API | 6.7% | 3.1% | cross | 3.7 px/s | ±79 px | 0.12 |
| Landing Page | 23.4% | 13.7% | cross | 4.1 px/s | ±79 px | 0.14 |
| Zapier | 40.1% | 7.0% | cross | 4.5 px/s | ±79 px | 0.16 |
| WordPress | 56.7% | 17.5% | cross | 4.9 px/s | ±79 px | 0.19 |
| Brand Kit | 73.4% | 10.7% | cross | 5.3 px/s | ±79 px | 0.12 |
| React | 90.1% | 4.0% | cross | 3.7 px/s | ±79 px | 0.14 |
| Google Ads | 28.4% | 94.6% | cross | 4.1 px/s | ±79 px | 0.14 |
| GA4 | 48.4% | 92.3% | cross | 4.5 px/s | ±79 px | 0.16 |
| Reels | 68.4% | 95.9% | cross | 4.9 px/s | ±79 px | 0.19 |
| Framer | 88.4% | 93.6% | cross | 5.3 px/s | ±79 px | 0.12 |
| Google Ads | 16.7% | 3.1% | breathe | 2.0 px/s | ±11 px | 0.10 |
| GA4 | 50.0% | 3.1% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Reels | 83.3% | 3.1% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Framer | 16.7% | 9.8% | breathe | 2.7 px/s | ±11 px | 0.09 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| WhatsApp API | 19.1% | 3.3% | cross | 1.0 px/s | ±21 px | 0.12 |
| Landing Page | 69.1% | 10.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Google Ads | 69.1% | 96.2% | cross | 1.1 px/s | ±21 px | 0.14 |
| Google Ads | 75.0% | 3.5% | breathe | 0.6 px/s | ±3 px | 0.10 |
| GA4 | 25.0% | 11.0% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

13 words on desktop, 6 on a phone: 5 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Analytics | 9.4% | 3.5% | cross | 4.4 px/s | ±79 px | 0.10 |
| Figma | 29.4% | 10.8% | cross | 4.9 px/s | ±79 px | 0.12 |
| Google Ads | 49.4% | 6.1% | cross | 5.4 px/s | ±79 px | 0.13 |
| GA4 | 69.4% | 13.4% | cross | 5.9 px/s | ±79 px | 0.15 |
| Reels | 89.4% | 8.7% | cross | 6.4 px/s | ±79 px | 0.10 |
| WordPress | 29.4% | 93.4% | cross | 4.9 px/s | ±79 px | 0.12 |
| Brand Kit | 49.4% | 90.3% | cross | 5.4 px/s | ±79 px | 0.13 |
| React | 69.4% | 95.2% | cross | 5.9 px/s | ±79 px | 0.15 |
| Meta Ads | 89.4% | 92.0% | cross | 6.4 px/s | ±79 px | 0.10 |
| WordPress | 16.7% | 3.4% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Brand Kit | 83.3% | 3.4% | breathe | 2.7 px/s | ±11 px | 0.10 |
| React | 16.7% | 10.8% | breathe | 2.9 px/s | ±11 px | 0.11 |
| Meta Ads | 83.3% | 10.8% | breathe | 3.2 px/s | ±11 px | 0.07 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Analytics | 14.4% | 2.7% | cross | 1.2 px/s | ±21 px | 0.10 |
| Figma | 47.7% | 5.2% | cross | 1.3 px/s | ±21 px | 0.12 |
| Google Ads | 81.0% | 3.6% | cross | 1.5 px/s | ±21 px | 0.13 |
| WordPress | 47.7% | 97.0% | cross | 1.3 px/s | ±21 px | 0.12 |
| WordPress | 25.0% | 36.3% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Brand Kit | 75.0% | 36.3% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 3 — band 02

8 words on desktop, 5 on a phone: 3 in the top margin, 2 in the bottom margin, 1 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Landing Page | 17.0% | 5.6% | cross | 5.1 px/s | ±79 px | 0.10 |
| Zapier | 50.3% | 21.0% | cross | 5.6 px/s | ±79 px | 0.12 |
| WordPress | 83.7% | 11.2% | cross | 6.2 px/s | ±79 px | 0.13 |
| GA4 | 50.3% | 89.4% | cross | 5.6 px/s | ±79 px | 0.12 |
| Reels | 83.7% | 84.4% | cross | 6.2 px/s | ±79 px | 0.13 |
| Meta Ads | 95.6% | 50.0% | rise | 6.2 px/s | ±23 px | 0.13 |
| GA4 | 50.0% | 5.5% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Reels | 16.7% | 17.5% | breathe | 3.1 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Landing Page | 26.3% | 5.2% | cross | 1.4 px/s | ±21 px | 0.10 |
| Zapier | 76.3% | 14.9% | cross | 1.5 px/s | ±21 px | 0.12 |
| GA4 | 76.3% | 94.2% | cross | 1.5 px/s | ±21 px | 0.12 |
| GA4 | 75.0% | 5.4% | breathe | 0.8 px/s | ±3 px | 0.08 |
| Reels | 25.0% | 17.2% | breathe | 0.8 px/s | ±3 px | 0.10 |

</details>

### Band 4 — band 4

4 words on desktop, 0 on a phone: 2 in the top margin, 1 in the bottom margin, 1 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Figma | 15.1% | 11.9% | cross | 5.8 px/s | ±79 px | 0.12 |
| React | 81.7% | 12.8% | cross | 7.1 px/s | ±79 px | 0.16 |
| Brand Kit | 73.4% | 87.0% | cross | 6.4 px/s | ±79 px | 0.14 |
| Brand Kit | 50.0% | 11.7% | breathe | 3.2 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |

</details>

### Band 5 — band 5

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Zapier | 16.0% | 4.4% | cross | 3.7 px/s | ±79 px | 0.12 |
| WordPress | 49.4% | 14.7% | cross | 4.1 px/s | ±79 px | 0.14 |
| Brand Kit | 82.7% | 8.1% | cross | 4.5 px/s | ±79 px | 0.16 |
| Zapier | 16.0% | 81.0% | cross | 3.7 px/s | ±79 px | 0.12 |
| WordPress | 49.4% | 89.9% | cross | 4.1 px/s | ±79 px | 0.14 |
| Brand Kit | 82.7% | 84.2% | cross | 4.5 px/s | ±79 px | 0.16 |
| Canva | 12.2% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Canva | 87.8% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Reels | 50.0% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Framer | 16.7% | 13.6% | breathe | 2.3 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Zapier | 22.7% | 5.0% | cross | 1.0 px/s | ±21 px | 0.12 |
| WordPress | 72.7% | 10.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Reels | 72.7% | 92.2% | cross | 1.1 px/s | ±21 px | 0.14 |

</details>

### Band 6 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Google Ads | 8.7% | 4.4% | cross | 4.4 px/s | ±79 px | 0.11 |
| GA4 | 25.4% | 10.4% | cross | 4.9 px/s | ±79 px | 0.11 |
| Reels | 42.0% | 6.6% | cross | 5.4 px/s | ±79 px | 0.11 |
| Framer | 58.7% | 12.6% | cross | 5.9 px/s | ±79 px | 0.11 |
| Shopify | 75.3% | 8.7% | cross | 6.4 px/s | ±79 px | 0.11 |
| Copywriting | 92.0% | 4.9% | cross | 4.4 px/s | ±79 px | 0.11 |
| React | 16.7% | 4.3% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Meta Ads | 50.0% | 4.3% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Canva | 83.3% | 4.3% | breathe | 2.9 px/s | ±11 px | 0.08 |
| SEO | 16.7% | 13.6% | breathe | 3.2 px/s | ±11 px | 0.08 |
| WhatsApp API | 50.0% | 13.6% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| React | 26.3% | 3.1% | cross | 1.3 px/s | ±21 px | 0.11 |
| Meta Ads | 43.0% | 2.5% | cross | 1.5 px/s | ±21 px | 0.11 |
| Analytics | 76.3% | 2.9% | cross | 1.7 px/s | ±21 px | 0.11 |

</details>

## content-creation.html

A pillar page: hero, spec grid, split, next-pillar strip, CTA. The field leans on the hero's top margin, the outer columns of the spec grid and the open side of the CTA.

### Band 1 — page hero

14 words on desktop, 5 on a phone: 6 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 8.0% | 3.1% | cross | 3.7 px/s | ±79 px | 0.12 |
| Next.js | 24.6% | 13.7% | cross | 4.1 px/s | ±79 px | 0.14 |
| Analytics | 41.3% | 7.0% | cross | 4.5 px/s | ±79 px | 0.16 |
| Figma | 58.0% | 17.5% | cross | 4.9 px/s | ±79 px | 0.19 |
| Google Ads | 74.7% | 10.7% | cross | 5.3 px/s | ±79 px | 0.12 |
| GA4 | 91.3% | 4.0% | cross | 3.7 px/s | ±79 px | 0.14 |
| Landing Page | 29.6% | 94.6% | cross | 4.1 px/s | ±79 px | 0.14 |
| Zapier | 49.6% | 92.3% | cross | 4.5 px/s | ±79 px | 0.16 |
| WordPress | 69.7% | 95.9% | cross | 4.9 px/s | ±79 px | 0.19 |
| Brand Kit | 89.6% | 93.6% | cross | 5.3 px/s | ±79 px | 0.12 |
| Landing Page | 16.7% | 3.1% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Zapier | 50.0% | 3.1% | breathe | 2.3 px/s | ±11 px | 0.12 |
| WordPress | 83.3% | 3.1% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Brand Kit | 16.7% | 9.8% | breathe | 2.7 px/s | ±11 px | 0.09 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 23.7% | 3.3% | cross | 1.0 px/s | ±21 px | 0.12 |
| Next.js | 73.7% | 10.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Landing Page | 73.7% | 96.2% | cross | 1.1 px/s | ±21 px | 0.14 |
| Landing Page | 75.0% | 3.5% | breathe | 0.6 px/s | ±3 px | 0.10 |
| Zapier | 25.0% | 11.0% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

13 words on desktop, 6 on a phone: 5 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 10.6% | 3.5% | cross | 4.4 px/s | ±79 px | 0.10 |
| WhatsApp API | 30.6% | 10.8% | cross | 4.9 px/s | ±79 px | 0.12 |
| Landing Page | 50.6% | 6.1% | cross | 5.4 px/s | ±79 px | 0.13 |
| Zapier | 70.6% | 13.4% | cross | 5.9 px/s | ±79 px | 0.15 |
| WordPress | 90.6% | 8.7% | cross | 6.4 px/s | ±79 px | 0.10 |
| Figma | 30.6% | 93.4% | cross | 4.9 px/s | ±79 px | 0.12 |
| Google Ads | 50.6% | 90.3% | cross | 5.4 px/s | ±79 px | 0.13 |
| GA4 | 70.6% | 95.2% | cross | 5.9 px/s | ±79 px | 0.15 |
| Reels | 90.6% | 92.0% | cross | 6.4 px/s | ±79 px | 0.10 |
| Figma | 16.7% | 3.4% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Google Ads | 83.3% | 3.4% | breathe | 2.7 px/s | ±11 px | 0.10 |
| GA4 | 16.7% | 10.8% | breathe | 2.9 px/s | ±11 px | 0.11 |
| Reels | 83.3% | 10.8% | breathe | 3.2 px/s | ±11 px | 0.07 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 19.0% | 2.8% | cross | 1.2 px/s | ±21 px | 0.10 |
| WhatsApp API | 52.3% | 5.3% | cross | 1.3 px/s | ±21 px | 0.12 |
| Landing Page | 85.6% | 3.7% | cross | 1.5 px/s | ±21 px | 0.13 |
| Figma | 52.3% | 96.9% | cross | 1.3 px/s | ±21 px | 0.12 |
| Figma | 25.0% | 37.4% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Google Ads | 75.0% | 37.4% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 3 — band 02

8 words on desktop, 5 on a phone: 3 in the top margin, 2 in the bottom margin, 1 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 18.3% | 6.2% | cross | 5.1 px/s | ±79 px | 0.10 |
| Analytics | 51.6% | 23.2% | cross | 5.6 px/s | ±79 px | 0.12 |
| Figma | 85.0% | 12.3% | cross | 6.2 px/s | ±79 px | 0.13 |
| Next.js | 26.6% | 79.7% | cross | 5.1 px/s | ±79 px | 0.10 |
| Analytics | 76.6% | 88.3% | cross | 5.6 px/s | ±79 px | 0.12 |
| Reels | 95.9% | 50.0% | rise | 6.2 px/s | ±23 px | 0.13 |
| Zapier | 50.0% | 6.1% | breathe | 2.8 px/s | ±11 px | 0.08 |
| WordPress | 16.7% | 19.3% | breathe | 3.1 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 30.9% | 5.9% | cross | 1.4 px/s | ±21 px | 0.10 |
| Analytics | 80.9% | 16.9% | cross | 1.5 px/s | ±21 px | 0.12 |
| Zapier | 80.9% | 93.4% | cross | 1.5 px/s | ±21 px | 0.12 |
| Zapier | 75.0% | 6.2% | breathe | 0.8 px/s | ±3 px | 0.08 |
| WordPress | 25.0% | 19.5% | breathe | 0.8 px/s | ±3 px | 0.10 |

</details>

### Band 4 — band 4

4 words on desktop, 0 on a phone: 2 in the top margin, 1 in the bottom margin, 1 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| WhatsApp API | 16.3% | 11.9% | cross | 5.8 px/s | ±79 px | 0.12 |
| GA4 | 83.0% | 12.8% | cross | 7.1 px/s | ±79 px | 0.16 |
| Google Ads | 74.7% | 87.0% | cross | 6.4 px/s | ±79 px | 0.14 |
| Google Ads | 50.0% | 11.7% | breathe | 3.2 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |

</details>

### Band 5 — band 5

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Analytics | 17.3% | 4.4% | cross | 3.7 px/s | ±79 px | 0.12 |
| Figma | 50.6% | 14.7% | cross | 4.1 px/s | ±79 px | 0.14 |
| Google Ads | 84.0% | 8.1% | cross | 4.5 px/s | ±79 px | 0.16 |
| Analytics | 17.3% | 81.0% | cross | 3.7 px/s | ±79 px | 0.12 |
| Figma | 50.6% | 89.9% | cross | 4.1 px/s | ±79 px | 0.14 |
| Google Ads | 84.0% | 84.2% | cross | 4.5 px/s | ±79 px | 0.16 |
| Framer | 12.1% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Framer | 87.9% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| WordPress | 50.0% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Brand Kit | 16.7% | 13.6% | breathe | 2.3 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Analytics | 27.3% | 5.0% | cross | 1.0 px/s | ±21 px | 0.12 |
| Figma | 77.3% | 10.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| WordPress | 77.3% | 92.2% | cross | 1.1 px/s | ±21 px | 0.14 |

</details>

### Band 6 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Landing Page | 10.0% | 4.4% | cross | 4.4 px/s | ±79 px | 0.11 |
| Zapier | 26.6% | 10.4% | cross | 4.9 px/s | ±79 px | 0.11 |
| WordPress | 43.3% | 6.6% | cross | 5.4 px/s | ±79 px | 0.11 |
| Brand Kit | 60.0% | 12.6% | cross | 5.9 px/s | ±79 px | 0.11 |
| React | 76.6% | 8.7% | cross | 6.4 px/s | ±79 px | 0.11 |
| Meta Ads | 93.3% | 4.9% | cross | 4.4 px/s | ±79 px | 0.11 |
| GA4 | 16.7% | 4.3% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Reels | 50.0% | 4.3% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Framer | 83.3% | 4.3% | breathe | 2.9 px/s | ±11 px | 0.08 |
| Shopify | 16.7% | 13.6% | breathe | 3.2 px/s | ±11 px | 0.08 |
| Copywriting | 50.0% | 13.6% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Landing Page | 14.2% | 2.2% | cross | 1.2 px/s | ±21 px | 0.11 |
| Reels | 47.6% | 2.5% | cross | 1.5 px/s | ±21 px | 0.11 |
| SEO | 80.9% | 2.9% | cross | 1.7 px/s | ±21 px | 0.11 |

</details>

## it-solutions.html

A pillar page: hero, spec grid, split, next-pillar strip, CTA. The field leans on the hero's top margin, the outer columns of the spec grid and the open side of the CTA.

### Band 1 — page hero

14 words on desktop, 5 on a phone: 5 in the top margin, 5 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 8.4% | 3.5% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 28.4% | 15.4% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 48.4% | 7.8% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 68.4% | 19.6% | cross | 4.9 px/s | ±79 px | 0.19 |
| Landing Page | 88.4% | 12.1% | cross | 5.3 px/s | ±79 px | 0.12 |
| Meta Ads | 8.4% | 89.8% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 28.4% | 93.9% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 48.4% | 91.3% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 68.4% | 95.3% | cross | 4.9 px/s | ±79 px | 0.19 |
| Landing Page | 88.4% | 92.8% | cross | 5.3 px/s | ±79 px | 0.12 |
| Next.js | 16.7% | 3.5% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Analytics | 83.3% | 3.5% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Figma | 16.7% | 11.0% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Google Ads | 16.7% | 18.5% | breathe | 2.7 px/s | ±11 px | 0.09 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 10.8% | 3.2% | cross | 1.0 px/s | ±21 px | 0.12 |
| Canva | 44.1% | 10.4% | cross | 1.1 px/s | ±21 px | 0.14 |
| SEO | 77.4% | 5.8% | cross | 1.2 px/s | ±21 px | 0.16 |
| Next.js | 69.1% | 96.3% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 25.0% | 10.6% | breathe | 0.6 px/s | ±3 px | 0.10 |

</details>

### Band 2 — band 01

13 words on desktop, 6 on a phone: 5 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 9.4% | 3.5% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 29.4% | 10.8% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 49.4% | 6.1% | cross | 5.4 px/s | ±79 px | 0.13 |
| Analytics | 69.4% | 13.4% | cross | 5.9 px/s | ±79 px | 0.15 |
| Figma | 89.4% | 8.7% | cross | 6.4 px/s | ±79 px | 0.10 |
| WhatsApp API | 29.4% | 93.4% | cross | 4.9 px/s | ±79 px | 0.12 |
| Landing Page | 49.4% | 90.3% | cross | 5.4 px/s | ±79 px | 0.13 |
| Zapier | 69.4% | 95.2% | cross | 5.9 px/s | ±79 px | 0.15 |
| WordPress | 89.4% | 92.0% | cross | 6.4 px/s | ±79 px | 0.10 |
| WhatsApp API | 16.7% | 3.4% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Landing Page | 83.3% | 3.4% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Zapier | 16.7% | 10.8% | breathe | 2.9 px/s | ±11 px | 0.11 |
| WordPress | 83.3% | 10.8% | breathe | 3.2 px/s | ±11 px | 0.07 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 14.4% | 2.8% | cross | 1.2 px/s | ±21 px | 0.10 |
| Copywriting | 47.7% | 5.3% | cross | 1.3 px/s | ±21 px | 0.12 |
| Next.js | 81.0% | 3.7% | cross | 1.5 px/s | ±21 px | 0.13 |
| WhatsApp API | 47.7% | 96.9% | cross | 1.3 px/s | ±21 px | 0.12 |
| WhatsApp API | 25.0% | 37.4% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Landing Page | 75.0% | 37.4% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 3 — band 02

8 words on desktop, 5 on a phone: 3 in the top margin, 2 in the bottom margin, 1 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 17.0% | 6.2% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 50.3% | 23.2% | cross | 5.6 px/s | ±79 px | 0.12 |
| WhatsApp API | 83.7% | 12.3% | cross | 6.2 px/s | ±79 px | 0.13 |
| Canva | 25.4% | 79.7% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 75.3% | 88.3% | cross | 5.6 px/s | ±79 px | 0.12 |
| WordPress | 95.9% | 50.0% | rise | 6.2 px/s | ±23 px | 0.13 |
| Analytics | 50.0% | 6.1% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Figma | 16.7% | 19.3% | breathe | 3.1 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 26.3% | 5.9% | cross | 1.4 px/s | ±21 px | 0.10 |
| SEO | 76.3% | 16.9% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 76.3% | 93.4% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 75.0% | 6.2% | breathe | 0.8 px/s | ±3 px | 0.08 |
| Figma | 25.0% | 19.5% | breathe | 0.8 px/s | ±3 px | 0.10 |

</details>

### Band 4 — band 4

4 words on desktop, 0 on a phone: 2 in the top margin, 1 in the bottom margin, 1 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 15.0% | 11.9% | cross | 5.8 px/s | ±79 px | 0.12 |
| Zapier | 81.7% | 12.8% | cross | 7.1 px/s | ±79 px | 0.16 |
| Landing Page | 73.4% | 87.0% | cross | 6.4 px/s | ±79 px | 0.14 |
| Landing Page | 50.0% | 11.7% | breathe | 3.2 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |

</details>

### Band 5 — band 5

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 16.0% | 4.4% | cross | 3.7 px/s | ±79 px | 0.12 |
| WhatsApp API | 49.4% | 14.7% | cross | 4.1 px/s | ±79 px | 0.14 |
| Landing Page | 82.7% | 8.1% | cross | 4.5 px/s | ±79 px | 0.16 |
| SEO | 16.0% | 81.0% | cross | 3.7 px/s | ±79 px | 0.12 |
| WhatsApp API | 49.4% | 89.9% | cross | 4.1 px/s | ±79 px | 0.14 |
| Landing Page | 82.7% | 84.2% | cross | 4.5 px/s | ±79 px | 0.16 |
| Brand Kit | 12.1% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Brand Kit | 87.9% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Figma | 50.0% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Google Ads | 16.7% | 13.6% | breathe | 2.3 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 22.7% | 5.0% | cross | 1.0 px/s | ±21 px | 0.12 |
| WhatsApp API | 72.7% | 10.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Figma | 72.7% | 92.2% | cross | 1.1 px/s | ±21 px | 0.14 |

</details>

### Band 6 — footer

11 words on desktop, 4 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 8.7% | 4.4% | cross | 4.4 px/s | ±79 px | 0.11 |
| Analytics | 25.4% | 10.4% | cross | 4.9 px/s | ±79 px | 0.11 |
| Figma | 42.0% | 6.6% | cross | 5.4 px/s | ±79 px | 0.11 |
| Google Ads | 58.7% | 12.6% | cross | 5.9 px/s | ±79 px | 0.11 |
| GA4 | 75.3% | 8.7% | cross | 6.4 px/s | ±79 px | 0.11 |
| Reels | 92.0% | 4.9% | cross | 4.4 px/s | ±79 px | 0.11 |
| Zapier | 16.7% | 4.3% | breathe | 2.4 px/s | ±11 px | 0.08 |
| WordPress | 50.0% | 4.3% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Brand Kit | 83.3% | 4.3% | breathe | 2.9 px/s | ±11 px | 0.08 |
| React | 16.7% | 13.6% | breathe | 3.2 px/s | ±11 px | 0.08 |
| Meta Ads | 50.0% | 13.6% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 9.6% | 2.2% | cross | 1.2 px/s | ±21 px | 0.11 |
| WordPress | 43.0% | 2.5% | cross | 1.5 px/s | ±21 px | 0.11 |
| Shopify | 76.3% | 2.9% | cross | 1.7 px/s | ±21 px | 0.11 |
| Zapier | 25.0% | 2.3% | breathe | 0.7 px/s | ±3 px | 0.08 |

</details>

## process.html

Five bands around a numbered step list. The field stays in the margins above and below each band and in the gaps between the step cards.

### Band 1 — page hero

13 words on desktop, 5 on a phone: 5 in the top margin, 3 in the bottom margin, 2 in the side gutter, 3 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Reels | 9.7% | 3.6% | cross | 3.7 px/s | ±79 px | 0.12 |
| Framer | 29.6% | 15.5% | cross | 4.1 px/s | ±79 px | 0.14 |
| Shopify | 49.6% | 7.9% | cross | 4.5 px/s | ±79 px | 0.16 |
| Copywriting | 69.7% | 19.8% | cross | 4.9 px/s | ±79 px | 0.19 |
| Next.js | 89.6% | 12.2% | cross | 5.3 px/s | ±79 px | 0.12 |
| Canva | 37.1% | 93.8% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 62.2% | 91.2% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 87.2% | 95.3% | cross | 4.9 px/s | ±79 px | 0.19 |
| Analytics | 84.0% | 25.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Figma | 84.0% | 75.0% | rise | 4.9 px/s | ±23 px | 0.19 |
| Canva | 16.7% | 3.5% | breathe | 2.0 px/s | ±11 px | 0.10 |
| SEO | 83.3% | 3.5% | breathe | 2.3 px/s | ±11 px | 0.12 |
| WhatsApp API | 16.7% | 11.1% | breathe | 2.5 px/s | ±11 px | 0.13 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Reels | 23.7% | 5.8% | cross | 1.0 px/s | ±21 px | 0.12 |
| Framer | 73.7% | 18.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Canva | 73.7% | 93.4% | cross | 1.1 px/s | ±21 px | 0.14 |
| Canva | 75.0% | 6.0% | breathe | 0.6 px/s | ±3 px | 0.10 |
| SEO | 25.0% | 19.1% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

18 words on desktop, 11 on a phone: 7 in the top margin, 6 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| React | 7.8% | 1.9% | cross | 4.4 px/s | ±79 px | 0.10 |
| Meta Ads | 22.1% | 5.9% | cross | 4.9 px/s | ±79 px | 0.12 |
| Canva | 36.4% | 3.4% | cross | 5.4 px/s | ±79 px | 0.13 |
| SEO | 50.6% | 7.4% | cross | 5.9 px/s | ±79 px | 0.15 |
| WhatsApp API | 64.9% | 4.8% | cross | 6.4 px/s | ±79 px | 0.10 |
| Landing Page | 79.2% | 2.2% | cross | 4.4 px/s | ±79 px | 0.12 |
| Zapier | 93.5% | 6.2% | cross | 4.9 px/s | ±79 px | 0.13 |
| React | 9.0% | 87.6% | cross | 4.4 px/s | ±79 px | 0.10 |
| Meta Ads | 25.6% | 94.0% | cross | 4.9 px/s | ±79 px | 0.12 |
| Canva | 42.3% | 89.9% | cross | 5.4 px/s | ±79 px | 0.13 |
| SEO | 59.0% | 96.3% | cross | 5.9 px/s | ±79 px | 0.15 |
| WhatsApp API | 75.6% | 92.2% | cross | 6.4 px/s | ±79 px | 0.10 |
| Landing Page | 92.3% | 88.2% | cross | 4.4 px/s | ±79 px | 0.12 |
| Copywriting | 16.7% | 1.9% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Next.js | 50.0% | 1.9% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Analytics | 83.3% | 5.9% | breathe | 2.9 px/s | ±11 px | 0.11 |
| Figma | 16.7% | 24.3% | breathe | 3.2 px/s | ±11 px | 0.07 |
| Google Ads | 50.0% | 24.3% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| React | 14.8% | 1.9% | cross | 1.2 px/s | ±21 px | 0.10 |
| Meta Ads | 39.8% | 3.6% | cross | 1.3 px/s | ±21 px | 0.12 |
| Canva | 64.8% | 2.5% | cross | 1.5 px/s | ±21 px | 0.13 |
| SEO | 89.8% | 4.2% | cross | 1.6 px/s | ±21 px | 0.15 |
| React | 14.8% | 93.6% | cross | 1.2 px/s | ±21 px | 0.10 |
| Meta Ads | 39.8% | 96.4% | cross | 1.3 px/s | ±21 px | 0.12 |
| Canva | 64.8% | 94.6% | cross | 1.5 px/s | ±21 px | 0.13 |
| SEO | 89.8% | 97.4% | cross | 1.6 px/s | ±21 px | 0.15 |
| Copywriting | 25.0% | 23.0% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Next.js | 75.0% | 23.0% | breathe | 0.7 px/s | ±3 px | 0.10 |
| Analytics | 25.0% | 41.9% | breathe | 0.8 px/s | ±3 px | 0.11 |

</details>

### Band 3 — band 02

11 words on desktop, 5 on a phone: 4 in the top margin, 4 in the bottom margin, 3 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Framer | 14.1% | 4.2% | cross | 5.1 px/s | ±79 px | 0.10 |
| Shopify | 39.1% | 15.8% | cross | 5.6 px/s | ±79 px | 0.12 |
| Copywriting | 64.1% | 8.4% | cross | 6.2 px/s | ±79 px | 0.13 |
| Next.js | 89.1% | 20.0% | cross | 6.8 px/s | ±79 px | 0.15 |
| Framer | 14.1% | 86.2% | cross | 5.1 px/s | ±79 px | 0.10 |
| Shopify | 39.1% | 92.0% | cross | 5.6 px/s | ±79 px | 0.12 |
| Copywriting | 64.1% | 88.3% | cross | 6.2 px/s | ±79 px | 0.13 |
| Next.js | 89.1% | 94.1% | cross | 6.8 px/s | ±79 px | 0.15 |
| SEO | 50.0% | 4.1% | breathe | 2.8 px/s | ±11 px | 0.08 |
| WhatsApp API | 83.3% | 4.1% | breathe | 3.1 px/s | ±11 px | 0.10 |
| Landing Page | 16.7% | 13.1% | breathe | 3.4 px/s | ±11 px | 0.11 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Framer | 30.9% | 4.1% | cross | 1.4 px/s | ±21 px | 0.10 |
| Shopify | 80.9% | 11.7% | cross | 1.5 px/s | ±21 px | 0.12 |
| SEO | 80.9% | 95.4% | cross | 1.5 px/s | ±21 px | 0.12 |
| SEO | 75.0% | 4.3% | breathe | 0.8 px/s | ±3 px | 0.08 |
| WhatsApp API | 25.0% | 13.6% | breathe | 0.8 px/s | ±3 px | 0.10 |

</details>

### Band 4 — band 4

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 16.3% | 4.4% | cross | 5.8 px/s | ±79 px | 0.12 |
| Canva | 49.6% | 14.7% | cross | 6.4 px/s | ±79 px | 0.14 |
| SEO | 83.0% | 8.1% | cross | 7.1 px/s | ±79 px | 0.16 |
| Meta Ads | 16.3% | 81.0% | cross | 5.8 px/s | ±79 px | 0.12 |
| Canva | 49.6% | 89.9% | cross | 6.4 px/s | ±79 px | 0.14 |
| SEO | 83.0% | 84.2% | cross | 7.1 px/s | ±79 px | 0.16 |
| Zapier | 12.1% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| Zapier | 87.9% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| Next.js | 50.0% | 4.3% | breathe | 3.2 px/s | ±11 px | 0.10 |
| Analytics | 16.7% | 13.6% | breathe | 3.5 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 23.7% | 5.0% | cross | 1.6 px/s | ±21 px | 0.12 |
| Canva | 73.7% | 10.8% | cross | 1.7 px/s | ±21 px | 0.14 |
| Next.js | 73.7% | 92.2% | cross | 1.7 px/s | ±21 px | 0.14 |

</details>

### Band 5 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 9.0% | 4.4% | cross | 3.7 px/s | ±79 px | 0.11 |
| Copywriting | 25.6% | 10.4% | cross | 4.1 px/s | ±79 px | 0.11 |
| Next.js | 42.3% | 6.6% | cross | 4.5 px/s | ±79 px | 0.11 |
| Analytics | 59.0% | 12.6% | cross | 4.9 px/s | ±79 px | 0.11 |
| Figma | 75.6% | 8.7% | cross | 5.3 px/s | ±79 px | 0.11 |
| Google Ads | 92.3% | 4.9% | cross | 3.7 px/s | ±79 px | 0.11 |
| WhatsApp API | 16.7% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.08 |
| Landing Page | 50.0% | 4.3% | breathe | 2.3 px/s | ±11 px | 0.08 |
| Zapier | 83.3% | 4.3% | breathe | 2.5 px/s | ±11 px | 0.08 |
| WordPress | 16.7% | 13.6% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Brand Kit | 50.0% | 13.6% | breathe | 1.8 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 10.6% | 2.2% | cross | 1.0 px/s | ±21 px | 0.11 |
| Landing Page | 44.0% | 2.5% | cross | 1.2 px/s | ±21 px | 0.11 |
| Reels | 77.3% | 2.9% | cross | 1.4 px/s | ±21 px | 0.11 |

</details>

## contact.html

The shortest page: three bands and a form in the middle. Words stay out of the form entirely, above and below it.

### Band 1 — page hero

11 words on desktop, 5 on a phone: 4 in the top margin, 3 in the bottom margin, 1 in the side gutter, 3 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| WordPress | 10.9% | 3.7% | cross | 3.7 px/s | ±79 px | 0.12 |
| Brand Kit | 35.9% | 16.2% | cross | 4.1 px/s | ±79 px | 0.14 |
| React | 60.9% | 8.2% | cross | 4.5 px/s | ±79 px | 0.16 |
| Meta Ads | 85.9% | 20.8% | cross | 4.9 px/s | ±79 px | 0.19 |
| Framer | 35.9% | 93.5% | cross | 4.1 px/s | ±79 px | 0.14 |
| Shopify | 60.9% | 90.8% | cross | 4.5 px/s | ±79 px | 0.16 |
| Copywriting | 85.9% | 95.1% | cross | 4.9 px/s | ±79 px | 0.19 |
| Figma | 84.0% | 75.0% | rise | 4.9 px/s | ±23 px | 0.19 |
| Framer | 16.7% | 3.7% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Shopify | 50.0% | 3.7% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Copywriting | 83.3% | 3.7% | breathe | 2.5 px/s | ±11 px | 0.13 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| WordPress | 19.1% | 6.4% | cross | 1.0 px/s | ±21 px | 0.12 |
| Brand Kit | 69.1% | 20.7% | cross | 1.1 px/s | ±21 px | 0.14 |
| Framer | 69.1% | 92.7% | cross | 1.1 px/s | ±21 px | 0.14 |
| Framer | 75.0% | 6.7% | breathe | 0.6 px/s | ±3 px | 0.10 |
| Shopify | 25.0% | 21.1% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

17 words on desktop, 8 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| GA4 | 6.5% | 2.6% | cross | 4.4 px/s | ±79 px | 0.10 |
| Reels | 20.8% | 8.2% | cross | 4.9 px/s | ±79 px | 0.12 |
| Framer | 35.1% | 4.6% | cross | 5.4 px/s | ±79 px | 0.13 |
| Shopify | 49.4% | 10.1% | cross | 5.9 px/s | ±79 px | 0.15 |
| Copywriting | 63.6% | 6.6% | cross | 6.4 px/s | ±79 px | 0.10 |
| Next.js | 77.9% | 3.1% | cross | 4.4 px/s | ±79 px | 0.12 |
| Analytics | 92.2% | 8.6% | cross | 4.9 px/s | ±79 px | 0.13 |
| Meta Ads | 24.4% | 93.9% | cross | 4.9 px/s | ±79 px | 0.12 |
| Canva | 41.0% | 90.5% | cross | 5.4 px/s | ±79 px | 0.13 |
| SEO | 57.7% | 95.9% | cross | 5.9 px/s | ±79 px | 0.15 |
| WhatsApp API | 74.4% | 92.4% | cross | 6.4 px/s | ±79 px | 0.10 |
| Landing Page | 91.0% | 89.0% | cross | 4.4 px/s | ±79 px | 0.12 |
| Meta Ads | 16.7% | 2.6% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Canva | 50.0% | 2.6% | breathe | 2.7 px/s | ±11 px | 0.10 |
| SEO | 83.3% | 2.6% | breathe | 2.9 px/s | ±11 px | 0.11 |
| WhatsApp API | 83.3% | 8.2% | breathe | 3.2 px/s | ±11 px | 0.07 |
| Landing Page | 16.7% | 89.4% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| GA4 | 7.7% | 1.6% | cross | 1.2 px/s | ±21 px | 0.10 |
| Reels | 27.7% | 3.5% | cross | 1.3 px/s | ±21 px | 0.12 |
| Framer | 47.7% | 2.3% | cross | 1.5 px/s | ±21 px | 0.13 |
| Shopify | 67.7% | 4.1% | cross | 1.6 px/s | ±21 px | 0.15 |
| Meta Ads | 35.2% | 97.5% | cross | 1.3 px/s | ±21 px | 0.12 |
| Canva | 60.2% | 96.7% | cross | 1.5 px/s | ±21 px | 0.13 |
| SEO | 85.2% | 98.0% | cross | 1.6 px/s | ±21 px | 0.15 |
| Meta Ads | 75.0% | 1.7% | breathe | 0.7 px/s | ±3 px | 0.08 |

</details>

### Band 3 — footer

11 words on desktop, 2 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Brand Kit | 8.7% | 4.4% | cross | 5.1 px/s | ±79 px | 0.11 |
| React | 25.4% | 10.4% | cross | 5.6 px/s | ±79 px | 0.11 |
| Meta Ads | 42.0% | 6.6% | cross | 6.2 px/s | ±79 px | 0.11 |
| Canva | 58.7% | 12.6% | cross | 6.8 px/s | ±79 px | 0.11 |
| SEO | 75.3% | 8.7% | cross | 7.3 px/s | ±79 px | 0.11 |
| WhatsApp API | 92.0% | 4.9% | cross | 5.1 px/s | ±79 px | 0.11 |
| Shopify | 16.7% | 4.3% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Copywriting | 50.0% | 4.3% | breathe | 3.1 px/s | ±11 px | 0.08 |
| Next.js | 83.3% | 4.3% | breathe | 3.4 px/s | ±11 px | 0.08 |
| Analytics | 16.7% | 13.6% | breathe | 3.7 px/s | ±11 px | 0.08 |
| Figma | 50.0% | 13.6% | breathe | 2.5 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 26.3% | 3.1% | cross | 1.5 px/s | ±21 px | 0.11 |
| GA4 | 76.3% | 2.9% | cross | 2.0 px/s | ±21 px | 0.11 |

</details>

## Changing it later

Edit `float-plan.js` directly: move a word's `x`/`y`, change its `d`, raise `s` for a faster word, `a` for a longer drift, `o` for more presence. Any position that would fall behind content shows up in the audit, so keep each word inside the band's breathing space or gaps.

To re-plan after a layout change, load any page and run `tools/plan-float-layer.js` in the browser console at 1440x900 and at 390x844, then paste both results into `float-plan.js`.


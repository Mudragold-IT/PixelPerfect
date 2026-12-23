# The floating layer

Every word that drifts on the site is planned here, not generated. `float-plan.js` holds the plan as data; `main.js` only renders it. Positions are fractions of the band box, so a word keeps its place as the layout reflows.

Two sets are drawn for every band: **wide** (900px and up, measured at 1440x900) and **narrow** (below 900px, measured at 390x844). Speeds and drift below are shown in pixels at those design widths.

Motion roles:

- **cross** — travels sideways in its lane, slow and steady, in the band's top or bottom breathing space.
- **rise** — travels up and down inside a side gutter.
- **breathe** — a small orbit in a gap between blocks, barely moving, the faintest layer.

Nothing sits behind a heading, a paragraph, a button, a card, a form field or a photograph: each position was measured against the real boxes of that band, and the drift margin is part of the box.

## At a glance

| Page | Bands | Words, wide | Words, narrow |
| --- | --- | --- | --- |
| index.html | 9 | 119 | 44 |
| about.html | 5 | 62 | 23 |
| work.html | 7 | 93 | 28 |
| digital-marketing.html | 6 | 60 | 22 |
| content-creation.html | 6 | 60 | 22 |
| it-solutions.html | 6 | 60 | 22 |
| process.html | 5 | 63 | 27 |
| contact.html | 3 | 39 | 15 |
| **all eight pages** | **47** | **556** | **203** |

## index.html

The home page carries the most bands, so each one holds a lighter field than a single-band page would. The words gather where the composition is open: the margin under the hero copy, the edges of the pillar strip, and the tall gaps the proof and quote cards leave between them.

### Band 1 — hero

19 words on desktop, 7 on a phone: 11 in the top margin, 8 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 3.6% | 2.4% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 12.7% | 11.2% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 21.7% | 5.5% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 30.8% | 14.3% | cross | 4.9 px/s | ±79 px | 0.19 |
| Landing Page | 39.9% | 8.7% | cross | 5.3 px/s | ±79 px | 0.12 |
| Zapier | 49.0% | 3.1% | cross | 3.7 px/s | ±79 px | 0.14 |
| WordPress | 58.1% | 11.9% | cross | 4.1 px/s | ±79 px | 0.16 |
| Brand Kit | 67.2% | 6.3% | cross | 4.5 px/s | ±79 px | 0.19 |
| React | 76.3% | 15.0% | cross | 4.9 px/s | ±79 px | 0.12 |
| Meta Ads | 85.4% | 9.4% | cross | 5.3 px/s | ±79 px | 0.14 |
| Canva | 94.5% | 3.8% | cross | 3.7 px/s | ±79 px | 0.16 |
| Next.js | 16.7% | 2.3% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Analytics | 83.3% | 2.3% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Figma | 16.7% | 7.4% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Google Ads | 50.0% | 7.4% | breathe | 2.7 px/s | ±11 px | 0.09 |
| GA4 | 16.7% | 12.4% | breathe | 1.8 px/s | ±11 px | 0.10 |
| Reels | 50.0% | 12.4% | breathe | 2.0 px/s | ±11 px | 0.12 |
| Framer | 83.3% | 67.8% | breathe | 2.3 px/s | ±11 px | 0.13 |
| Shopify | 16.7% | 72.9% | breathe | 2.5 px/s | ±11 px | 0.09 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 15.2% | 5.2% | cross | 1.1 px/s | ±21 px | 0.14 |
| WordPress | 40.2% | 6.5% | cross | 1.3 px/s | ±21 px | 0.19 |
| Shopify | 65.2% | 1.8% | cross | 1.0 px/s | ±21 px | 0.14 |
| Copywriting | 77.7% | 5.5% | cross | 1.1 px/s | ±21 px | 0.16 |
| Next.js | 25.0% | 1.6% | breathe | 0.6 px/s | ±3 px | 0.10 |
| Analytics | 25.0% | 61.1% | breathe | 0.6 px/s | ±3 px | 0.12 |
| Figma | 75.0% | 61.1% | breathe | 0.7 px/s | ±3 px | 0.13 |

</details>

### Band 2 — band 01

16 words on desktop, 8 on a phone: 7 in the top margin, 4 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 7.1% | 2.5% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 21.4% | 7.6% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 35.7% | 4.3% | cross | 5.4 px/s | ±79 px | 0.13 |
| Analytics | 50.0% | 9.4% | cross | 5.9 px/s | ±79 px | 0.15 |
| Figma | 64.3% | 6.2% | cross | 6.4 px/s | ±79 px | 0.10 |
| Google Ads | 78.6% | 2.9% | cross | 4.4 px/s | ±79 px | 0.12 |
| GA4 | 92.9% | 8.0% | cross | 4.9 px/s | ±79 px | 0.13 |
| WhatsApp API | 25.0% | 95.4% | cross | 4.9 px/s | ±79 px | 0.12 |
| Landing Page | 41.7% | 93.2% | cross | 5.4 px/s | ±79 px | 0.13 |
| Zapier | 58.3% | 96.6% | cross | 5.9 px/s | ±79 px | 0.15 |
| WordPress | 75.0% | 94.4% | cross | 6.4 px/s | ±79 px | 0.10 |
| WhatsApp API | 16.7% | 2.4% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Landing Page | 50.0% | 2.4% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Zapier | 83.3% | 7.6% | breathe | 2.9 px/s | ±11 px | 0.11 |
| WordPress | 16.7% | 31.1% | breathe | 3.2 px/s | ±11 px | 0.07 |
| Brand Kit | 50.0% | 31.1% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 12.5% | 1.9% | cross | 1.2 px/s | ±21 px | 0.10 |
| Copywriting | 37.5% | 3.6% | cross | 1.3 px/s | ±21 px | 0.12 |
| Next.js | 62.5% | 2.5% | cross | 1.5 px/s | ±21 px | 0.13 |
| Analytics | 87.5% | 4.3% | cross | 1.6 px/s | ±21 px | 0.15 |
| WhatsApp API | 37.5% | 97.9% | cross | 1.3 px/s | ±21 px | 0.12 |
| GA4 | 87.5% | 98.0% | cross | 1.6 px/s | ±21 px | 0.15 |
| WhatsApp API | 25.0% | 31.8% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Landing Page | 75.0% | 31.8% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 3 — band 02

16 words on desktop, 7 on a phone: 7 in the top margin, 4 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 8.1% | 1.4% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 22.4% | 4.4% | cross | 5.6 px/s | ±79 px | 0.12 |
| WhatsApp API | 36.7% | 2.5% | cross | 6.2 px/s | ±79 px | 0.13 |
| Landing Page | 51.0% | 5.5% | cross | 6.8 px/s | ±79 px | 0.15 |
| Zapier | 65.3% | 3.5% | cross | 7.3 px/s | ±79 px | 0.10 |
| WordPress | 79.5% | 1.7% | cross | 5.1 px/s | ±79 px | 0.12 |
| Brand Kit | 93.8% | 4.6% | cross | 5.6 px/s | ±79 px | 0.13 |
| Analytics | 26.0% | 97.3% | cross | 5.6 px/s | ±79 px | 0.12 |
| Figma | 42.6% | 96.1% | cross | 6.2 px/s | ±79 px | 0.13 |
| Google Ads | 59.3% | 98.0% | cross | 6.8 px/s | ±79 px | 0.15 |
| GA4 | 76.0% | 96.8% | cross | 7.3 px/s | ±79 px | 0.10 |
| Analytics | 16.7% | 1.4% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Figma | 50.0% | 1.4% | breathe | 3.1 px/s | ±11 px | 0.10 |
| Google Ads | 16.7% | 4.4% | breathe | 3.4 px/s | ±11 px | 0.11 |
| GA4 | 83.3% | 4.4% | breathe | 3.7 px/s | ±11 px | 0.07 |
| Reels | 16.7% | 17.9% | breathe | 2.5 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 13.6% | 1.0% | cross | 1.4 px/s | ±21 px | 0.10 |
| SEO | 33.6% | 2.0% | cross | 1.5 px/s | ±21 px | 0.12 |
| WhatsApp API | 53.6% | 1.4% | cross | 1.7 px/s | ±21 px | 0.13 |
| Analytics | 41.1% | 98.9% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 25.0% | 12.6% | breathe | 0.8 px/s | ±3 px | 0.08 |
| Figma | 75.0% | 12.6% | breathe | 0.8 px/s | ±3 px | 0.10 |
| Google Ads | 75.0% | 98.8% | breathe | 0.9 px/s | ±3 px | 0.11 |

</details>

### Band 4 — band 03

13 words on desktop, 5 on a phone: 5 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 9.0% | 3.4% | cross | 5.8 px/s | ±79 px | 0.12 |
| Next.js | 29.0% | 10.6% | cross | 6.4 px/s | ±79 px | 0.14 |
| Analytics | 49.0% | 6.0% | cross | 7.1 px/s | ±79 px | 0.16 |
| Figma | 69.0% | 13.2% | cross | 7.7 px/s | ±79 px | 0.19 |
| Google Ads | 89.0% | 8.6% | cross | 8.4 px/s | ±79 px | 0.12 |
| Landing Page | 29.0% | 93.5% | cross | 6.4 px/s | ±79 px | 0.14 |
| Zapier | 49.0% | 90.5% | cross | 7.1 px/s | ±79 px | 0.16 |
| WordPress | 69.0% | 95.2% | cross | 7.7 px/s | ±79 px | 0.19 |
| Brand Kit | 89.0% | 92.2% | cross | 8.4 px/s | ±79 px | 0.12 |
| Landing Page | 16.7% | 3.4% | breathe | 3.2 px/s | ±11 px | 0.10 |
| Zapier | 83.3% | 3.4% | breathe | 3.5 px/s | ±11 px | 0.12 |
| WordPress | 16.7% | 10.7% | breathe | 3.9 px/s | ±11 px | 0.13 |
| Brand Kit | 16.7% | 36.2% | breathe | 4.2 px/s | ±11 px | 0.09 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Landing Page | 26.4% | 3.5% | cross | 1.7 px/s | ±21 px | 0.14 |
| Zapier | 46.4% | 2.4% | cross | 1.9 px/s | ±21 px | 0.16 |
| WordPress | 66.4% | 4.1% | cross | 2.1 px/s | ±21 px | 0.19 |
| Landing Page | 33.9% | 98.0% | cross | 1.7 px/s | ±21 px | 0.14 |
| Reels | 83.9% | 98.1% | cross | 2.1 px/s | ±21 px | 0.19 |

</details>

### Band 5 — band 5

6 words on desktop, 0 on a phone: 2 in the top margin, 2 in the bottom margin, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 10.0% | 3.7% | cross | 3.7 px/s | ±79 px | 0.10 |
| Google Ads | 50.0% | 4.0% | cross | 4.5 px/s | ±79 px | 0.13 |
| Figma | 37.5% | 96.0% | cross | 4.1 px/s | ±79 px | 0.12 |
| React | 87.5% | 96.2% | cross | 4.9 px/s | ±79 px | 0.15 |
| Figma | 16.7% | 3.6% | breathe | 2.0 px/s | ±11 px | 0.08 |
| Google Ads | 83.3% | 3.6% | breathe | 2.3 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |

</details>

### Band 6 — band 04

16 words on desktop, 8 on a phone: 7 in the top margin, 4 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 8.1% | 2.9% | cross | 4.4 px/s | ±79 px | 0.10 |
| Analytics | 22.4% | 9.0% | cross | 4.9 px/s | ±79 px | 0.12 |
| Figma | 36.7% | 5.1% | cross | 5.4 px/s | ±79 px | 0.13 |
| Google Ads | 51.0% | 11.2% | cross | 5.9 px/s | ±79 px | 0.15 |
| GA4 | 65.3% | 7.3% | cross | 6.4 px/s | ±79 px | 0.10 |
| Reels | 79.5% | 3.4% | cross | 4.4 px/s | ±79 px | 0.12 |
| Framer | 93.8% | 9.5% | cross | 4.9 px/s | ±79 px | 0.13 |
| Zapier | 26.0% | 94.5% | cross | 4.9 px/s | ±79 px | 0.12 |
| WordPress | 42.6% | 91.9% | cross | 5.4 px/s | ±79 px | 0.13 |
| Brand Kit | 59.3% | 96.0% | cross | 5.9 px/s | ±79 px | 0.15 |
| React | 76.0% | 93.3% | cross | 6.4 px/s | ±79 px | 0.10 |
| Zapier | 16.7% | 2.9% | breathe | 2.4 px/s | ±11 px | 0.08 |
| WordPress | 50.0% | 2.9% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Brand Kit | 16.7% | 9.0% | breathe | 2.9 px/s | ±11 px | 0.11 |
| React | 83.3% | 9.0% | breathe | 3.2 px/s | ±11 px | 0.07 |
| Meta Ads | 16.7% | 36.9% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 13.6% | 1.6% | cross | 1.2 px/s | ±21 px | 0.10 |
| Analytics | 33.6% | 3.1% | cross | 1.3 px/s | ±21 px | 0.12 |
| Figma | 53.6% | 2.1% | cross | 1.5 px/s | ±21 px | 0.13 |
| Google Ads | 73.6% | 3.6% | cross | 1.6 px/s | ±21 px | 0.15 |
| Zapier | 41.1% | 98.2% | cross | 1.3 px/s | ±21 px | 0.12 |
| Framer | 91.1% | 98.3% | cross | 1.6 px/s | ±21 px | 0.15 |
| Zapier | 25.0% | 19.9% | breathe | 0.7 px/s | ±3 px | 0.08 |
| WordPress | 75.0% | 19.9% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 7 — band 05

12 words on desktop, 3 on a phone: 5 in the top margin, 3 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| WhatsApp API | 9.0% | 3.6% | cross | 5.1 px/s | ±79 px | 0.10 |
| Landing Page | 29.0% | 11.1% | cross | 5.6 px/s | ±79 px | 0.12 |
| Zapier | 49.0% | 6.3% | cross | 6.2 px/s | ±79 px | 0.13 |
| WordPress | 69.0% | 13.8% | cross | 6.8 px/s | ±79 px | 0.15 |
| Brand Kit | 89.0% | 9.0% | cross | 7.3 px/s | ±79 px | 0.10 |
| Google Ads | 36.5% | 93.2% | cross | 5.6 px/s | ±79 px | 0.12 |
| GA4 | 61.5% | 90.0% | cross | 6.2 px/s | ±79 px | 0.13 |
| Reels | 86.5% | 95.0% | cross | 6.8 px/s | ±79 px | 0.15 |
| Google Ads | 16.7% | 3.5% | breathe | 2.8 px/s | ±11 px | 0.08 |
| GA4 | 83.3% | 3.5% | breathe | 3.1 px/s | ±11 px | 0.10 |
| Reels | 16.7% | 11.1% | breathe | 3.4 px/s | ±11 px | 0.11 |
| Framer | 83.3% | 11.1% | breathe | 3.7 px/s | ±11 px | 0.07 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Google Ads | 46.4% | 4.6% | cross | 1.5 px/s | ±21 px | 0.12 |
| GA4 | 79.7% | 3.2% | cross | 1.7 px/s | ±21 px | 0.13 |
| Google Ads | 46.4% | 97.3% | cross | 1.5 px/s | ±21 px | 0.12 |

</details>

### Band 8 — band 8

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Analytics | 16.7% | 4.4% | cross | 5.8 px/s | ±79 px | 0.12 |
| Figma | 50.0% | 14.7% | cross | 6.4 px/s | ±79 px | 0.14 |
| Google Ads | 83.3% | 8.1% | cross | 7.1 px/s | ±79 px | 0.16 |
| Analytics | 16.7% | 81.0% | cross | 5.8 px/s | ±79 px | 0.12 |
| Figma | 50.0% | 89.9% | cross | 6.4 px/s | ±79 px | 0.14 |
| Google Ads | 83.3% | 84.2% | cross | 7.1 px/s | ±79 px | 0.16 |
| Framer | 12.1% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| Framer | 87.9% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| WordPress | 50.0% | 4.3% | breathe | 3.2 px/s | ±11 px | 0.10 |
| Brand Kit | 16.7% | 13.6% | breathe | 3.5 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Analytics | 25.0% | 5.0% | cross | 1.6 px/s | ±21 px | 0.12 |
| Figma | 75.0% | 10.8% | cross | 1.7 px/s | ±21 px | 0.14 |
| WordPress | 75.0% | 92.2% | cross | 1.7 px/s | ±21 px | 0.14 |

</details>

### Band 9 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Landing Page | 9.3% | 4.4% | cross | 3.7 px/s | ±79 px | 0.11 |
| Zapier | 26.0% | 10.4% | cross | 4.1 px/s | ±79 px | 0.11 |
| WordPress | 42.6% | 6.6% | cross | 4.5 px/s | ±79 px | 0.11 |
| Brand Kit | 59.3% | 12.6% | cross | 4.9 px/s | ±79 px | 0.11 |
| React | 76.0% | 8.7% | cross | 5.3 px/s | ±79 px | 0.11 |
| Meta Ads | 92.7% | 4.9% | cross | 3.7 px/s | ±79 px | 0.11 |
| GA4 | 16.7% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.08 |
| Reels | 50.0% | 4.3% | breathe | 2.3 px/s | ±11 px | 0.08 |
| Framer | 83.3% | 4.3% | breathe | 2.5 px/s | ±11 px | 0.08 |
| Shopify | 16.7% | 13.6% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Copywriting | 50.0% | 13.6% | breathe | 1.8 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| GA4 | 28.6% | 3.1% | cross | 1.1 px/s | ±21 px | 0.11 |
| Reels | 45.3% | 2.5% | cross | 1.2 px/s | ±21 px | 0.11 |
| SEO | 78.6% | 2.9% | cross | 1.4 px/s | ±21 px | 0.11 |

</details>

## about.html

Five bands of mostly narrow copy columns. The field takes the top and bottom breathing space, and the wide right-hand gap that the split sections leave empty.

### Band 1 — page hero

17 words on desktop, 5 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 6.2% | 2.6% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 20.4% | 11.5% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 34.7% | 5.8% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 49.0% | 14.7% | cross | 4.9 px/s | ±79 px | 0.19 |
| Landing Page | 63.3% | 9.0% | cross | 5.3 px/s | ±79 px | 0.12 |
| Zapier | 77.6% | 3.4% | cross | 3.7 px/s | ±79 px | 0.14 |
| WordPress | 91.9% | 12.2% | cross | 4.1 px/s | ±79 px | 0.16 |
| Next.js | 24.0% | 95.4% | cross | 4.1 px/s | ±79 px | 0.14 |
| Analytics | 40.7% | 93.5% | cross | 4.5 px/s | ±79 px | 0.16 |
| Figma | 57.4% | 96.5% | cross | 4.9 px/s | ±79 px | 0.19 |
| Google Ads | 74.0% | 94.6% | cross | 5.3 px/s | ±79 px | 0.12 |
| GA4 | 90.7% | 92.6% | cross | 3.7 px/s | ±79 px | 0.14 |
| Next.js | 16.7% | 2.6% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Analytics | 50.0% | 2.6% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Figma | 83.3% | 2.6% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Google Ads | 50.0% | 8.2% | breathe | 2.7 px/s | ±11 px | 0.09 |
| GA4 | 83.3% | 8.2% | breathe | 1.8 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 13.1% | 3.2% | cross | 1.0 px/s | ±21 px | 0.12 |
| Canva | 46.4% | 10.5% | cross | 1.1 px/s | ±21 px | 0.14 |
| SEO | 79.7% | 5.8% | cross | 1.2 px/s | ±21 px | 0.16 |
| Next.js | 71.4% | 96.3% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 25.0% | 10.6% | breathe | 0.6 px/s | ±3 px | 0.10 |

</details>

### Band 2 — band 01

8 words on desktop, 5 on a phone: 3 in the top margin, 2 in the bottom margin, 1 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 16.7% | 5.8% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 50.0% | 21.5% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 83.3% | 11.5% | cross | 5.4 px/s | ±79 px | 0.13 |
| Shopify | 25.0% | 81.2% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 75.0% | 89.1% | cross | 4.9 px/s | ±79 px | 0.12 |
| Google Ads | 95.9% | 50.0% | rise | 5.4 px/s | ±23 px | 0.13 |
| WhatsApp API | 50.0% | 5.7% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Landing Page | 16.7% | 17.9% | breathe | 2.7 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 25.0% | 5.2% | cross | 1.2 px/s | ±21 px | 0.10 |
| Copywriting | 75.0% | 15.0% | cross | 1.3 px/s | ±21 px | 0.12 |
| WhatsApp API | 75.0% | 94.2% | cross | 1.3 px/s | ±21 px | 0.12 |
| WhatsApp API | 75.0% | 5.5% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Landing Page | 25.0% | 17.3% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 3 — band 02

16 words on desktop, 7 on a phone: 7 in the top margin, 4 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 8.1% | 2.7% | cross | 5.1 px/s | ±79 px | 0.12 |
| SEO | 22.4% | 8.4% | cross | 5.6 px/s | ±79 px | 0.14 |
| WhatsApp API | 36.7% | 4.8% | cross | 6.2 px/s | ±79 px | 0.16 |
| Landing Page | 51.0% | 10.4% | cross | 6.8 px/s | ±79 px | 0.19 |
| Zapier | 65.3% | 6.8% | cross | 7.3 px/s | ±79 px | 0.12 |
| WordPress | 79.5% | 3.2% | cross | 5.1 px/s | ±79 px | 0.14 |
| Brand Kit | 93.8% | 8.8% | cross | 5.6 px/s | ±79 px | 0.16 |
| Analytics | 26.0% | 94.9% | cross | 5.6 px/s | ±79 px | 0.14 |
| Figma | 42.6% | 92.5% | cross | 6.2 px/s | ±79 px | 0.16 |
| Google Ads | 59.3% | 96.2% | cross | 6.8 px/s | ±79 px | 0.19 |
| GA4 | 76.0% | 93.8% | cross | 7.3 px/s | ±79 px | 0.12 |
| Analytics | 16.7% | 2.7% | breathe | 2.8 px/s | ±11 px | 0.10 |
| Figma | 50.0% | 2.7% | breathe | 3.1 px/s | ±11 px | 0.12 |
| Google Ads | 16.7% | 8.4% | breathe | 3.4 px/s | ±11 px | 0.13 |
| GA4 | 83.3% | 8.4% | breathe | 3.7 px/s | ±11 px | 0.09 |
| Reels | 16.7% | 28.6% | breathe | 2.5 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 16.1% | 2.2% | cross | 1.4 px/s | ±21 px | 0.12 |
| SEO | 41.1% | 4.2% | cross | 1.5 px/s | ±21 px | 0.14 |
| WhatsApp API | 66.1% | 2.9% | cross | 1.7 px/s | ±21 px | 0.16 |
| Analytics | 53.6% | 97.6% | cross | 1.5 px/s | ±21 px | 0.14 |
| Analytics | 25.0% | 26.7% | breathe | 0.8 px/s | ±3 px | 0.10 |
| Figma | 75.0% | 26.7% | breathe | 0.8 px/s | ±3 px | 0.12 |
| Google Ads | 25.0% | 97.5% | breathe | 0.9 px/s | ±3 px | 0.13 |

</details>

### Band 4 — band 4

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 15.7% | 4.4% | cross | 5.8 px/s | ±79 px | 0.12 |
| Next.js | 49.0% | 14.7% | cross | 6.4 px/s | ±79 px | 0.14 |
| Analytics | 82.3% | 8.1% | cross | 7.1 px/s | ±79 px | 0.16 |
| Copywriting | 15.7% | 81.0% | cross | 5.8 px/s | ±79 px | 0.12 |
| Next.js | 49.0% | 89.9% | cross | 6.4 px/s | ±79 px | 0.14 |
| Analytics | 82.3% | 84.2% | cross | 7.1 px/s | ±79 px | 0.16 |
| GA4 | 12.1% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| GA4 | 87.9% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| Landing Page | 50.0% | 4.3% | breathe | 3.2 px/s | ±11 px | 0.10 |
| Zapier | 16.7% | 13.6% | breathe | 3.5 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 21.4% | 5.0% | cross | 1.6 px/s | ±21 px | 0.12 |
| Next.js | 71.4% | 10.8% | cross | 1.7 px/s | ±21 px | 0.14 |
| Landing Page | 71.4% | 92.2% | cross | 1.7 px/s | ±21 px | 0.14 |

</details>

### Band 5 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 8.3% | 4.4% | cross | 3.7 px/s | ±79 px | 0.11 |
| WhatsApp API | 25.0% | 10.4% | cross | 4.1 px/s | ±79 px | 0.11 |
| Landing Page | 41.7% | 6.6% | cross | 4.5 px/s | ±79 px | 0.11 |
| Zapier | 58.3% | 12.6% | cross | 4.9 px/s | ±79 px | 0.11 |
| WordPress | 75.0% | 8.7% | cross | 5.3 px/s | ±79 px | 0.11 |
| Brand Kit | 91.7% | 4.9% | cross | 3.7 px/s | ±79 px | 0.11 |
| Figma | 16.7% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.08 |
| Google Ads | 50.0% | 4.3% | breathe | 2.3 px/s | ±11 px | 0.08 |
| GA4 | 83.3% | 4.3% | breathe | 2.5 px/s | ±11 px | 0.08 |
| Reels | 16.7% | 13.6% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Framer | 50.0% | 13.6% | breathe | 1.8 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 8.3% | 2.2% | cross | 1.0 px/s | ±21 px | 0.11 |
| Google Ads | 41.7% | 2.5% | cross | 1.2 px/s | ±21 px | 0.11 |
| Meta Ads | 75.0% | 2.9% | cross | 1.4 px/s | ±21 px | 0.11 |

</details>

## work.html

Case studies alternate paper and soft bands. The field sits in the margin above each case head and in the space the meta column leaves on the right, never over a case paragraph.

### Band 1 — page hero

17 words on desktop, 5 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 6.2% | 2.6% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 20.4% | 11.5% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 34.7% | 5.8% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 49.0% | 14.7% | cross | 4.9 px/s | ±79 px | 0.19 |
| Landing Page | 63.3% | 9.0% | cross | 5.3 px/s | ±79 px | 0.12 |
| Zapier | 77.6% | 3.4% | cross | 3.7 px/s | ±79 px | 0.14 |
| WordPress | 91.9% | 12.2% | cross | 4.1 px/s | ±79 px | 0.16 |
| Next.js | 24.0% | 95.4% | cross | 4.1 px/s | ±79 px | 0.14 |
| Analytics | 40.7% | 93.5% | cross | 4.5 px/s | ±79 px | 0.16 |
| Figma | 57.4% | 96.5% | cross | 4.9 px/s | ±79 px | 0.19 |
| Google Ads | 74.0% | 94.6% | cross | 5.3 px/s | ±79 px | 0.12 |
| GA4 | 90.7% | 92.6% | cross | 3.7 px/s | ±79 px | 0.14 |
| Next.js | 16.7% | 2.6% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Analytics | 50.0% | 2.6% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Figma | 83.3% | 2.6% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Google Ads | 50.0% | 8.2% | breathe | 2.7 px/s | ±11 px | 0.09 |
| GA4 | 83.3% | 8.2% | breathe | 1.8 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 21.4% | 3.5% | cross | 1.0 px/s | ±21 px | 0.12 |
| Canva | 71.4% | 11.5% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 71.4% | 95.9% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 75.0% | 3.7% | breathe | 0.6 px/s | ±3 px | 0.10 |
| Analytics | 25.0% | 11.7% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

17 words on desktop, 7 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 7.1% | 1.6% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 21.4% | 4.9% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 35.7% | 2.8% | cross | 5.4 px/s | ±79 px | 0.13 |
| Analytics | 50.0% | 6.1% | cross | 5.9 px/s | ±79 px | 0.15 |
| Figma | 64.3% | 4.0% | cross | 6.4 px/s | ±79 px | 0.10 |
| Google Ads | 78.6% | 1.9% | cross | 4.4 px/s | ±79 px | 0.12 |
| GA4 | 92.9% | 5.2% | cross | 4.9 px/s | ±79 px | 0.13 |
| WhatsApp API | 25.0% | 96.4% | cross | 4.9 px/s | ±79 px | 0.12 |
| Landing Page | 41.7% | 94.3% | cross | 5.4 px/s | ±79 px | 0.13 |
| Zapier | 58.3% | 97.5% | cross | 5.9 px/s | ±79 px | 0.15 |
| WordPress | 75.0% | 95.5% | cross | 6.4 px/s | ±79 px | 0.10 |
| Brand Kit | 91.7% | 93.4% | cross | 4.4 px/s | ±79 px | 0.12 |
| WhatsApp API | 16.7% | 1.6% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Landing Page | 50.0% | 1.6% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Zapier | 83.3% | 4.9% | breathe | 2.9 px/s | ±11 px | 0.11 |
| WordPress | 16.7% | 95.8% | breathe | 3.2 px/s | ±11 px | 0.07 |
| Brand Kit | 50.0% | 95.8% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 10.0% | 1.3% | cross | 1.2 px/s | ±21 px | 0.10 |
| Copywriting | 30.0% | 2.5% | cross | 1.3 px/s | ±21 px | 0.12 |
| Next.js | 50.0% | 1.7% | cross | 1.5 px/s | ±21 px | 0.13 |
| Analytics | 70.0% | 2.9% | cross | 1.6 px/s | ±21 px | 0.15 |
| Figma | 90.0% | 2.2% | cross | 1.7 px/s | ±21 px | 0.10 |
| WhatsApp API | 37.5% | 98.0% | cross | 1.3 px/s | ±21 px | 0.12 |
| GA4 | 87.5% | 98.4% | cross | 1.6 px/s | ±21 px | 0.15 |

</details>

### Band 3 — band 02

17 words on desktop, 5 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 8.1% | 1.6% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 22.4% | 5.1% | cross | 5.6 px/s | ±79 px | 0.12 |
| WhatsApp API | 36.7% | 2.9% | cross | 6.2 px/s | ±79 px | 0.13 |
| Landing Page | 51.0% | 6.3% | cross | 6.8 px/s | ±79 px | 0.15 |
| Zapier | 65.3% | 4.1% | cross | 7.3 px/s | ±79 px | 0.10 |
| WordPress | 79.5% | 1.9% | cross | 5.1 px/s | ±79 px | 0.12 |
| Brand Kit | 93.8% | 5.3% | cross | 5.6 px/s | ±79 px | 0.13 |
| Analytics | 26.0% | 96.2% | cross | 5.6 px/s | ±79 px | 0.12 |
| Figma | 42.6% | 94.1% | cross | 6.2 px/s | ±79 px | 0.13 |
| Google Ads | 59.3% | 97.4% | cross | 6.8 px/s | ±79 px | 0.15 |
| GA4 | 76.0% | 95.3% | cross | 7.3 px/s | ±79 px | 0.10 |
| Reels | 92.7% | 93.1% | cross | 5.1 px/s | ±79 px | 0.12 |
| Analytics | 16.7% | 1.6% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Figma | 50.0% | 1.6% | breathe | 3.1 px/s | ±11 px | 0.10 |
| Google Ads | 16.7% | 5.1% | breathe | 3.4 px/s | ±11 px | 0.11 |
| GA4 | 83.3% | 5.1% | breathe | 3.7 px/s | ±11 px | 0.07 |
| Reels | 16.7% | 93.7% | breathe | 2.5 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 13.6% | 1.4% | cross | 1.4 px/s | ±21 px | 0.10 |
| SEO | 33.6% | 2.6% | cross | 1.5 px/s | ±21 px | 0.12 |
| WhatsApp API | 53.6% | 1.8% | cross | 1.7 px/s | ±21 px | 0.13 |
| Analytics | 41.1% | 97.9% | cross | 1.5 px/s | ±21 px | 0.12 |
| Figma | 66.1% | 97.1% | cross | 1.7 px/s | ±21 px | 0.13 |

</details>

### Band 4 — band 03

17 words on desktop, 6 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 6.2% | 1.6% | cross | 5.8 px/s | ±79 px | 0.10 |
| Next.js | 20.4% | 4.9% | cross | 6.4 px/s | ±79 px | 0.12 |
| Analytics | 34.7% | 2.8% | cross | 7.1 px/s | ±79 px | 0.13 |
| Figma | 49.0% | 6.1% | cross | 7.7 px/s | ±79 px | 0.15 |
| Google Ads | 63.3% | 4.0% | cross | 8.4 px/s | ±79 px | 0.10 |
| GA4 | 77.6% | 1.9% | cross | 5.8 px/s | ±79 px | 0.12 |
| Reels | 91.9% | 5.2% | cross | 6.4 px/s | ±79 px | 0.13 |
| Landing Page | 24.0% | 96.3% | cross | 6.4 px/s | ±79 px | 0.12 |
| Zapier | 40.7% | 94.2% | cross | 7.1 px/s | ±79 px | 0.13 |
| WordPress | 57.4% | 97.5% | cross | 7.7 px/s | ±79 px | 0.15 |
| Brand Kit | 74.0% | 95.4% | cross | 8.4 px/s | ±79 px | 0.10 |
| React | 90.7% | 93.3% | cross | 5.8 px/s | ±79 px | 0.12 |
| Landing Page | 16.7% | 1.6% | breathe | 3.2 px/s | ±11 px | 0.08 |
| Zapier | 50.0% | 1.6% | breathe | 3.5 px/s | ±11 px | 0.10 |
| WordPress | 83.3% | 1.6% | breathe | 3.9 px/s | ±11 px | 0.11 |
| Brand Kit | 83.3% | 4.9% | breathe | 4.2 px/s | ±11 px | 0.07 |
| React | 16.7% | 94.5% | breathe | 2.9 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Landing Page | 26.4% | 2.5% | cross | 1.7 px/s | ±21 px | 0.12 |
| Zapier | 46.4% | 1.8% | cross | 1.9 px/s | ±21 px | 0.13 |
| WordPress | 66.4% | 3.0% | cross | 2.1 px/s | ±21 px | 0.15 |
| Landing Page | 33.9% | 97.9% | cross | 1.7 px/s | ±21 px | 0.12 |
| Zapier | 58.9% | 97.2% | cross | 1.9 px/s | ±21 px | 0.13 |
| WordPress | 83.9% | 98.4% | cross | 2.1 px/s | ±21 px | 0.15 |

</details>

### Band 5 — band 5

4 words on desktop, 0 on a phone: 2 in the top margin, 1 in the bottom margin, 1 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 16.7% | 11.9% | cross | 3.7 px/s | ±79 px | 0.12 |
| Google Ads | 83.3% | 12.8% | cross | 4.5 px/s | ±79 px | 0.16 |
| Figma | 75.0% | 87.0% | cross | 4.1 px/s | ±79 px | 0.14 |
| Figma | 50.0% | 11.7% | breathe | 2.0 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |

</details>

### Band 6 — band 6

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 17.6% | 4.4% | cross | 4.4 px/s | ±79 px | 0.12 |
| Analytics | 51.0% | 14.7% | cross | 4.9 px/s | ±79 px | 0.14 |
| Figma | 84.3% | 8.1% | cross | 5.4 px/s | ±79 px | 0.16 |
| Next.js | 17.6% | 81.0% | cross | 4.4 px/s | ±79 px | 0.12 |
| Analytics | 51.0% | 89.9% | cross | 4.9 px/s | ±79 px | 0.14 |
| Figma | 84.3% | 84.2% | cross | 5.4 px/s | ±79 px | 0.16 |
| Reels | 12.1% | 50.0% | rise | 5.4 px/s | ±23 px | 0.16 |
| Reels | 87.9% | 50.0% | rise | 5.4 px/s | ±23 px | 0.16 |
| Zapier | 50.0% | 4.3% | breathe | 2.4 px/s | ±11 px | 0.10 |
| WordPress | 16.7% | 13.6% | breathe | 2.7 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 28.6% | 5.0% | cross | 1.2 px/s | ±21 px | 0.12 |
| Analytics | 78.6% | 10.8% | cross | 1.3 px/s | ±21 px | 0.14 |
| Zapier | 78.6% | 92.2% | cross | 1.3 px/s | ±21 px | 0.14 |

</details>

### Band 7 — footer

11 words on desktop, 2 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| WhatsApp API | 7.3% | 4.4% | cross | 5.1 px/s | ±79 px | 0.11 |
| Landing Page | 24.0% | 10.4% | cross | 5.6 px/s | ±79 px | 0.11 |
| Zapier | 40.7% | 6.6% | cross | 6.2 px/s | ±79 px | 0.11 |
| WordPress | 57.4% | 12.6% | cross | 6.8 px/s | ±79 px | 0.11 |
| Brand Kit | 74.0% | 8.7% | cross | 7.3 px/s | ±79 px | 0.11 |
| React | 90.7% | 4.9% | cross | 5.1 px/s | ±79 px | 0.11 |
| Google Ads | 16.7% | 4.3% | breathe | 2.8 px/s | ±11 px | 0.08 |
| GA4 | 50.0% | 4.3% | breathe | 3.1 px/s | ±11 px | 0.08 |
| Reels | 83.3% | 4.3% | breathe | 3.4 px/s | ±11 px | 0.08 |
| Framer | 16.7% | 13.6% | breathe | 3.7 px/s | ±11 px | 0.08 |
| Shopify | 50.0% | 13.6% | breathe | 2.5 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Google Ads | 21.4% | 3.1% | cross | 1.5 px/s | ±21 px | 0.11 |
| Next.js | 71.4% | 2.9% | cross | 2.0 px/s | ±21 px | 0.11 |

</details>

## digital-marketing.html

A pillar page: hero, spec grid, split, next-pillar strip, CTA. The field leans on the hero's top margin, the outer columns of the spec grid and the open side of the CTA.

### Band 1 — page hero

14 words on desktop, 5 on a phone: 6 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 7.3% | 3.1% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 24.0% | 13.7% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 40.7% | 7.0% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 57.4% | 17.5% | cross | 4.9 px/s | ±79 px | 0.19 |
| Landing Page | 74.0% | 10.7% | cross | 5.3 px/s | ±79 px | 0.12 |
| Zapier | 90.7% | 4.0% | cross | 3.7 px/s | ±79 px | 0.14 |
| Next.js | 29.0% | 94.6% | cross | 4.1 px/s | ±79 px | 0.14 |
| Analytics | 49.0% | 92.3% | cross | 4.5 px/s | ±79 px | 0.16 |
| Figma | 69.0% | 95.9% | cross | 4.9 px/s | ±79 px | 0.19 |
| Google Ads | 89.0% | 93.6% | cross | 5.3 px/s | ±79 px | 0.12 |
| Next.js | 16.7% | 3.1% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Analytics | 50.0% | 3.1% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Figma | 83.3% | 3.1% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Google Ads | 16.7% | 9.8% | breathe | 2.7 px/s | ±11 px | 0.09 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 21.4% | 3.3% | cross | 1.0 px/s | ±21 px | 0.12 |
| Canva | 71.4% | 10.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 71.4% | 96.2% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 75.0% | 3.5% | breathe | 0.6 px/s | ±3 px | 0.10 |
| Analytics | 25.0% | 11.0% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

13 words on desktop, 6 on a phone: 5 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 10.0% | 3.5% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 30.0% | 10.8% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 50.0% | 6.1% | cross | 5.4 px/s | ±79 px | 0.13 |
| Analytics | 70.0% | 13.4% | cross | 5.9 px/s | ±79 px | 0.15 |
| Figma | 90.0% | 8.7% | cross | 6.4 px/s | ±79 px | 0.10 |
| WhatsApp API | 30.0% | 93.4% | cross | 4.9 px/s | ±79 px | 0.12 |
| Landing Page | 50.0% | 90.3% | cross | 5.4 px/s | ±79 px | 0.13 |
| Zapier | 70.0% | 95.2% | cross | 5.9 px/s | ±79 px | 0.15 |
| WordPress | 90.0% | 92.0% | cross | 6.4 px/s | ±79 px | 0.10 |
| WhatsApp API | 16.7% | 3.4% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Landing Page | 83.3% | 3.4% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Zapier | 16.7% | 10.8% | breathe | 2.9 px/s | ±11 px | 0.11 |
| WordPress | 83.3% | 10.8% | breathe | 3.2 px/s | ±11 px | 0.07 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 16.7% | 2.7% | cross | 1.2 px/s | ±21 px | 0.10 |
| Copywriting | 50.0% | 5.2% | cross | 1.3 px/s | ±21 px | 0.12 |
| Next.js | 83.3% | 3.6% | cross | 1.5 px/s | ±21 px | 0.13 |
| WhatsApp API | 50.0% | 97.0% | cross | 1.3 px/s | ±21 px | 0.12 |
| WhatsApp API | 25.0% | 36.3% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Landing Page | 75.0% | 36.3% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 3 — band 02

8 words on desktop, 5 on a phone: 3 in the top margin, 2 in the bottom margin, 1 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 17.6% | 5.6% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 51.0% | 21.0% | cross | 5.6 px/s | ±79 px | 0.12 |
| WhatsApp API | 84.3% | 11.2% | cross | 6.2 px/s | ±79 px | 0.13 |
| Analytics | 51.0% | 89.4% | cross | 5.6 px/s | ±79 px | 0.12 |
| Figma | 84.3% | 84.4% | cross | 6.2 px/s | ±79 px | 0.13 |
| WordPress | 95.9% | 50.0% | rise | 6.2 px/s | ±23 px | 0.13 |
| Analytics | 50.0% | 5.5% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Figma | 16.7% | 17.5% | breathe | 3.1 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 28.6% | 5.2% | cross | 1.4 px/s | ±21 px | 0.10 |
| SEO | 78.6% | 14.9% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 78.6% | 94.2% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 75.0% | 5.4% | breathe | 0.8 px/s | ±3 px | 0.08 |
| Figma | 25.0% | 17.2% | breathe | 0.8 px/s | ±3 px | 0.10 |

</details>

### Band 4 — band 4

4 words on desktop, 0 on a phone: 2 in the top margin, 1 in the bottom margin, 1 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 15.7% | 11.9% | cross | 5.8 px/s | ±79 px | 0.12 |
| Zapier | 82.3% | 12.8% | cross | 7.1 px/s | ±79 px | 0.16 |
| Landing Page | 74.0% | 87.0% | cross | 6.4 px/s | ±79 px | 0.14 |
| Landing Page | 50.0% | 11.7% | breathe | 3.2 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |

</details>

### Band 5 — band 5

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 16.7% | 4.4% | cross | 3.7 px/s | ±79 px | 0.12 |
| WhatsApp API | 50.0% | 14.7% | cross | 4.1 px/s | ±79 px | 0.14 |
| Landing Page | 83.3% | 8.1% | cross | 4.5 px/s | ±79 px | 0.16 |
| SEO | 16.7% | 81.0% | cross | 3.7 px/s | ±79 px | 0.12 |
| WhatsApp API | 50.0% | 89.9% | cross | 4.1 px/s | ±79 px | 0.14 |
| Landing Page | 83.3% | 84.2% | cross | 4.5 px/s | ±79 px | 0.16 |
| Brand Kit | 12.1% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Brand Kit | 87.9% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Figma | 50.0% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Google Ads | 16.7% | 13.6% | breathe | 2.3 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 25.0% | 5.0% | cross | 1.0 px/s | ±21 px | 0.12 |
| WhatsApp API | 75.0% | 10.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Figma | 75.0% | 92.2% | cross | 1.1 px/s | ±21 px | 0.14 |

</details>

### Band 6 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 9.3% | 4.4% | cross | 4.4 px/s | ±79 px | 0.11 |
| Analytics | 26.0% | 10.4% | cross | 4.9 px/s | ±79 px | 0.11 |
| Figma | 42.6% | 6.6% | cross | 5.4 px/s | ±79 px | 0.11 |
| Google Ads | 59.3% | 12.6% | cross | 5.9 px/s | ±79 px | 0.11 |
| GA4 | 76.0% | 8.7% | cross | 6.4 px/s | ±79 px | 0.11 |
| Reels | 92.7% | 4.9% | cross | 4.4 px/s | ±79 px | 0.11 |
| Zapier | 16.7% | 4.3% | breathe | 2.4 px/s | ±11 px | 0.08 |
| WordPress | 50.0% | 4.3% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Brand Kit | 83.3% | 4.3% | breathe | 2.9 px/s | ±11 px | 0.08 |
| React | 16.7% | 13.6% | breathe | 3.2 px/s | ±11 px | 0.08 |
| Meta Ads | 50.0% | 13.6% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 11.9% | 2.2% | cross | 1.2 px/s | ±21 px | 0.11 |
| WordPress | 45.3% | 2.5% | cross | 1.5 px/s | ±21 px | 0.11 |
| Shopify | 78.6% | 2.9% | cross | 1.7 px/s | ±21 px | 0.11 |

</details>

## content-creation.html

A pillar page: hero, spec grid, split, next-pillar strip, CTA. The field leans on the hero's top margin, the outer columns of the spec grid and the open side of the CTA.

### Band 1 — page hero

14 words on desktop, 5 on a phone: 6 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 7.3% | 3.1% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 24.0% | 13.7% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 40.7% | 7.0% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 57.4% | 17.5% | cross | 4.9 px/s | ±79 px | 0.19 |
| Landing Page | 74.0% | 10.7% | cross | 5.3 px/s | ±79 px | 0.12 |
| Zapier | 90.7% | 4.0% | cross | 3.7 px/s | ±79 px | 0.14 |
| Next.js | 29.0% | 94.6% | cross | 4.1 px/s | ±79 px | 0.14 |
| Analytics | 49.0% | 92.3% | cross | 4.5 px/s | ±79 px | 0.16 |
| Figma | 69.0% | 95.9% | cross | 4.9 px/s | ±79 px | 0.19 |
| Google Ads | 89.0% | 93.6% | cross | 5.3 px/s | ±79 px | 0.12 |
| Next.js | 16.7% | 3.1% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Analytics | 50.0% | 3.1% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Figma | 83.3% | 3.1% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Google Ads | 16.7% | 9.8% | breathe | 2.7 px/s | ±11 px | 0.09 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 21.4% | 3.3% | cross | 1.0 px/s | ±21 px | 0.12 |
| Canva | 71.4% | 10.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 71.4% | 96.2% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 75.0% | 3.5% | breathe | 0.6 px/s | ±3 px | 0.10 |
| Analytics | 25.0% | 11.0% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

13 words on desktop, 6 on a phone: 5 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 10.0% | 3.5% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 30.0% | 10.8% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 50.0% | 6.1% | cross | 5.4 px/s | ±79 px | 0.13 |
| Analytics | 70.0% | 13.4% | cross | 5.9 px/s | ±79 px | 0.15 |
| Figma | 90.0% | 8.7% | cross | 6.4 px/s | ±79 px | 0.10 |
| WhatsApp API | 30.0% | 93.4% | cross | 4.9 px/s | ±79 px | 0.12 |
| Landing Page | 50.0% | 90.3% | cross | 5.4 px/s | ±79 px | 0.13 |
| Zapier | 70.0% | 95.2% | cross | 5.9 px/s | ±79 px | 0.15 |
| WordPress | 90.0% | 92.0% | cross | 6.4 px/s | ±79 px | 0.10 |
| WhatsApp API | 16.7% | 3.4% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Landing Page | 83.3% | 3.4% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Zapier | 16.7% | 10.8% | breathe | 2.9 px/s | ±11 px | 0.11 |
| WordPress | 83.3% | 10.8% | breathe | 3.2 px/s | ±11 px | 0.07 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 16.7% | 2.8% | cross | 1.2 px/s | ±21 px | 0.10 |
| Copywriting | 50.0% | 5.3% | cross | 1.3 px/s | ±21 px | 0.12 |
| Next.js | 83.3% | 3.7% | cross | 1.5 px/s | ±21 px | 0.13 |
| WhatsApp API | 50.0% | 96.9% | cross | 1.3 px/s | ±21 px | 0.12 |
| WhatsApp API | 25.0% | 37.4% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Landing Page | 75.0% | 37.4% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 3 — band 02

8 words on desktop, 5 on a phone: 3 in the top margin, 2 in the bottom margin, 1 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 17.6% | 6.2% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 51.0% | 23.2% | cross | 5.6 px/s | ±79 px | 0.12 |
| WhatsApp API | 84.3% | 12.3% | cross | 6.2 px/s | ±79 px | 0.13 |
| Canva | 26.0% | 79.7% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 76.0% | 88.3% | cross | 5.6 px/s | ±79 px | 0.12 |
| WordPress | 95.9% | 50.0% | rise | 6.2 px/s | ±23 px | 0.13 |
| Analytics | 50.0% | 6.1% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Figma | 16.7% | 19.3% | breathe | 3.1 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 28.6% | 5.9% | cross | 1.4 px/s | ±21 px | 0.10 |
| SEO | 78.6% | 16.9% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 78.6% | 93.4% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 75.0% | 6.2% | breathe | 0.8 px/s | ±3 px | 0.08 |
| Figma | 25.0% | 19.5% | breathe | 0.8 px/s | ±3 px | 0.10 |

</details>

### Band 4 — band 4

4 words on desktop, 0 on a phone: 2 in the top margin, 1 in the bottom margin, 1 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 15.7% | 11.9% | cross | 5.8 px/s | ±79 px | 0.12 |
| Zapier | 82.3% | 12.8% | cross | 7.1 px/s | ±79 px | 0.16 |
| Landing Page | 74.0% | 87.0% | cross | 6.4 px/s | ±79 px | 0.14 |
| Landing Page | 50.0% | 11.7% | breathe | 3.2 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |

</details>

### Band 5 — band 5

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 16.7% | 4.4% | cross | 3.7 px/s | ±79 px | 0.12 |
| WhatsApp API | 50.0% | 14.7% | cross | 4.1 px/s | ±79 px | 0.14 |
| Landing Page | 83.3% | 8.1% | cross | 4.5 px/s | ±79 px | 0.16 |
| SEO | 16.7% | 81.0% | cross | 3.7 px/s | ±79 px | 0.12 |
| WhatsApp API | 50.0% | 89.9% | cross | 4.1 px/s | ±79 px | 0.14 |
| Landing Page | 83.3% | 84.2% | cross | 4.5 px/s | ±79 px | 0.16 |
| Brand Kit | 12.1% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Brand Kit | 87.9% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Figma | 50.0% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Google Ads | 16.7% | 13.6% | breathe | 2.3 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 25.0% | 5.0% | cross | 1.0 px/s | ±21 px | 0.12 |
| WhatsApp API | 75.0% | 10.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Figma | 75.0% | 92.2% | cross | 1.1 px/s | ±21 px | 0.14 |

</details>

### Band 6 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 9.3% | 4.4% | cross | 4.4 px/s | ±79 px | 0.11 |
| Analytics | 26.0% | 10.4% | cross | 4.9 px/s | ±79 px | 0.11 |
| Figma | 42.6% | 6.6% | cross | 5.4 px/s | ±79 px | 0.11 |
| Google Ads | 59.3% | 12.6% | cross | 5.9 px/s | ±79 px | 0.11 |
| GA4 | 76.0% | 8.7% | cross | 6.4 px/s | ±79 px | 0.11 |
| Reels | 92.7% | 4.9% | cross | 4.4 px/s | ±79 px | 0.11 |
| Zapier | 16.7% | 4.3% | breathe | 2.4 px/s | ±11 px | 0.08 |
| WordPress | 50.0% | 4.3% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Brand Kit | 83.3% | 4.3% | breathe | 2.9 px/s | ±11 px | 0.08 |
| React | 16.7% | 13.6% | breathe | 3.2 px/s | ±11 px | 0.08 |
| Meta Ads | 50.0% | 13.6% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 11.9% | 2.2% | cross | 1.2 px/s | ±21 px | 0.11 |
| WordPress | 45.3% | 2.5% | cross | 1.5 px/s | ±21 px | 0.11 |
| Shopify | 78.6% | 2.9% | cross | 1.7 px/s | ±21 px | 0.11 |

</details>

## it-solutions.html

A pillar page: hero, spec grid, split, next-pillar strip, CTA. The field leans on the hero's top margin, the outer columns of the spec grid and the open side of the CTA.

### Band 1 — page hero

14 words on desktop, 5 on a phone: 5 in the top margin, 5 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 9.0% | 3.5% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 29.0% | 15.4% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 49.0% | 7.8% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 69.0% | 19.6% | cross | 4.9 px/s | ±79 px | 0.19 |
| Landing Page | 89.0% | 12.1% | cross | 5.3 px/s | ±79 px | 0.12 |
| Meta Ads | 9.0% | 89.8% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 29.0% | 93.9% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 49.0% | 91.3% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 69.0% | 95.3% | cross | 4.9 px/s | ±79 px | 0.19 |
| Landing Page | 89.0% | 92.8% | cross | 5.3 px/s | ±79 px | 0.12 |
| Next.js | 16.7% | 3.5% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Analytics | 83.3% | 3.5% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Figma | 16.7% | 11.0% | breathe | 2.5 px/s | ±11 px | 0.13 |
| Google Ads | 16.7% | 18.5% | breathe | 2.7 px/s | ±11 px | 0.09 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 13.1% | 3.2% | cross | 1.0 px/s | ±21 px | 0.12 |
| Canva | 46.4% | 10.4% | cross | 1.1 px/s | ±21 px | 0.14 |
| SEO | 79.7% | 5.8% | cross | 1.2 px/s | ±21 px | 0.16 |
| Next.js | 71.4% | 96.3% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 25.0% | 10.6% | breathe | 0.6 px/s | ±3 px | 0.10 |

</details>

### Band 2 — band 01

13 words on desktop, 6 on a phone: 5 in the top margin, 4 in the bottom margin, 4 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 10.0% | 3.5% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 30.0% | 10.8% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 50.0% | 6.1% | cross | 5.4 px/s | ±79 px | 0.13 |
| Analytics | 70.0% | 13.4% | cross | 5.9 px/s | ±79 px | 0.15 |
| Figma | 90.0% | 8.7% | cross | 6.4 px/s | ±79 px | 0.10 |
| WhatsApp API | 30.0% | 93.4% | cross | 4.9 px/s | ±79 px | 0.12 |
| Landing Page | 50.0% | 90.3% | cross | 5.4 px/s | ±79 px | 0.13 |
| Zapier | 70.0% | 95.2% | cross | 5.9 px/s | ±79 px | 0.15 |
| WordPress | 90.0% | 92.0% | cross | 6.4 px/s | ±79 px | 0.10 |
| WhatsApp API | 16.7% | 3.4% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Landing Page | 83.3% | 3.4% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Zapier | 16.7% | 10.8% | breathe | 2.9 px/s | ±11 px | 0.11 |
| WordPress | 83.3% | 10.8% | breathe | 3.2 px/s | ±11 px | 0.07 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 16.7% | 2.8% | cross | 1.2 px/s | ±21 px | 0.10 |
| Copywriting | 50.0% | 5.3% | cross | 1.3 px/s | ±21 px | 0.12 |
| Next.js | 83.3% | 3.7% | cross | 1.5 px/s | ±21 px | 0.13 |
| WhatsApp API | 50.0% | 96.9% | cross | 1.3 px/s | ±21 px | 0.12 |
| WhatsApp API | 25.0% | 37.4% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Landing Page | 75.0% | 37.4% | breathe | 0.7 px/s | ±3 px | 0.10 |

</details>

### Band 3 — band 02

8 words on desktop, 5 on a phone: 3 in the top margin, 2 in the bottom margin, 1 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 17.6% | 6.2% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 51.0% | 23.2% | cross | 5.6 px/s | ±79 px | 0.12 |
| WhatsApp API | 84.3% | 12.3% | cross | 6.2 px/s | ±79 px | 0.13 |
| Canva | 26.0% | 79.7% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 76.0% | 88.3% | cross | 5.6 px/s | ±79 px | 0.12 |
| WordPress | 95.9% | 50.0% | rise | 6.2 px/s | ±23 px | 0.13 |
| Analytics | 50.0% | 6.1% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Figma | 16.7% | 19.3% | breathe | 3.1 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 28.6% | 5.9% | cross | 1.4 px/s | ±21 px | 0.10 |
| SEO | 78.6% | 16.9% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 78.6% | 93.4% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 75.0% | 6.2% | breathe | 0.8 px/s | ±3 px | 0.08 |
| Figma | 25.0% | 19.5% | breathe | 0.8 px/s | ±3 px | 0.10 |

</details>

### Band 4 — band 4

4 words on desktop, 0 on a phone: 2 in the top margin, 1 in the bottom margin, 1 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 15.7% | 11.9% | cross | 5.8 px/s | ±79 px | 0.12 |
| Zapier | 82.3% | 12.8% | cross | 7.1 px/s | ±79 px | 0.16 |
| Landing Page | 74.0% | 87.0% | cross | 6.4 px/s | ±79 px | 0.14 |
| Landing Page | 50.0% | 11.7% | breathe | 3.2 px/s | ±11 px | 0.10 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |

</details>

### Band 5 — band 5

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 16.7% | 4.4% | cross | 3.7 px/s | ±79 px | 0.12 |
| WhatsApp API | 50.0% | 14.7% | cross | 4.1 px/s | ±79 px | 0.14 |
| Landing Page | 83.3% | 8.1% | cross | 4.5 px/s | ±79 px | 0.16 |
| SEO | 16.7% | 81.0% | cross | 3.7 px/s | ±79 px | 0.12 |
| WhatsApp API | 50.0% | 89.9% | cross | 4.1 px/s | ±79 px | 0.14 |
| Landing Page | 83.3% | 84.2% | cross | 4.5 px/s | ±79 px | 0.16 |
| Brand Kit | 12.1% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Brand Kit | 87.9% | 50.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| Figma | 50.0% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Google Ads | 16.7% | 13.6% | breathe | 2.3 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 25.0% | 5.0% | cross | 1.0 px/s | ±21 px | 0.12 |
| WhatsApp API | 75.0% | 10.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Figma | 75.0% | 92.2% | cross | 1.1 px/s | ±21 px | 0.14 |

</details>

### Band 6 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 9.3% | 4.4% | cross | 4.4 px/s | ±79 px | 0.11 |
| Analytics | 26.0% | 10.4% | cross | 4.9 px/s | ±79 px | 0.11 |
| Figma | 42.6% | 6.6% | cross | 5.4 px/s | ±79 px | 0.11 |
| Google Ads | 59.3% | 12.6% | cross | 5.9 px/s | ±79 px | 0.11 |
| GA4 | 76.0% | 8.7% | cross | 6.4 px/s | ±79 px | 0.11 |
| Reels | 92.7% | 4.9% | cross | 4.4 px/s | ±79 px | 0.11 |
| Zapier | 16.7% | 4.3% | breathe | 2.4 px/s | ±11 px | 0.08 |
| WordPress | 50.0% | 4.3% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Brand Kit | 83.3% | 4.3% | breathe | 2.9 px/s | ±11 px | 0.08 |
| React | 16.7% | 13.6% | breathe | 3.2 px/s | ±11 px | 0.08 |
| Meta Ads | 50.0% | 13.6% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Next.js | 11.9% | 2.2% | cross | 1.2 px/s | ±21 px | 0.11 |
| WordPress | 45.3% | 2.5% | cross | 1.5 px/s | ±21 px | 0.11 |
| Shopify | 78.6% | 2.9% | cross | 1.7 px/s | ±21 px | 0.11 |

</details>

## process.html

Five bands around a numbered step list. The field stays in the margins above and below each band and in the gaps between the step cards.

### Band 1 — page hero

13 words on desktop, 5 on a phone: 5 in the top margin, 3 in the bottom margin, 2 in the side gutter, 3 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 9.0% | 3.6% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 29.0% | 15.5% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 49.0% | 7.9% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 69.0% | 19.8% | cross | 4.9 px/s | ±79 px | 0.19 |
| Landing Page | 89.0% | 12.2% | cross | 5.3 px/s | ±79 px | 0.12 |
| Next.js | 36.5% | 93.8% | cross | 4.1 px/s | ±79 px | 0.14 |
| Analytics | 61.5% | 91.2% | cross | 4.5 px/s | ±79 px | 0.16 |
| Figma | 86.5% | 95.3% | cross | 4.9 px/s | ±79 px | 0.19 |
| Zapier | 84.0% | 25.0% | rise | 4.5 px/s | ±23 px | 0.16 |
| WordPress | 84.0% | 75.0% | rise | 4.9 px/s | ±23 px | 0.19 |
| Next.js | 16.7% | 3.5% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Analytics | 83.3% | 3.5% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Figma | 16.7% | 11.1% | breathe | 2.5 px/s | ±11 px | 0.13 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 21.4% | 5.8% | cross | 1.0 px/s | ±21 px | 0.12 |
| Canva | 71.4% | 18.8% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 71.4% | 93.4% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 75.0% | 6.0% | breathe | 0.6 px/s | ±3 px | 0.10 |
| Analytics | 25.0% | 19.1% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

18 words on desktop, 11 on a phone: 7 in the top margin, 6 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 7.1% | 1.9% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 21.4% | 5.9% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 35.7% | 3.4% | cross | 5.4 px/s | ±79 px | 0.13 |
| Analytics | 50.0% | 7.4% | cross | 5.9 px/s | ±79 px | 0.15 |
| Figma | 64.3% | 4.8% | cross | 6.4 px/s | ±79 px | 0.10 |
| Google Ads | 78.6% | 2.2% | cross | 4.4 px/s | ±79 px | 0.12 |
| GA4 | 92.9% | 6.2% | cross | 4.9 px/s | ±79 px | 0.13 |
| Shopify | 8.3% | 87.6% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 25.0% | 94.0% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 41.7% | 89.9% | cross | 5.4 px/s | ±79 px | 0.13 |
| Analytics | 58.3% | 96.3% | cross | 5.9 px/s | ±79 px | 0.15 |
| Figma | 75.0% | 92.2% | cross | 6.4 px/s | ±79 px | 0.10 |
| Google Ads | 91.7% | 88.2% | cross | 4.4 px/s | ±79 px | 0.12 |
| WhatsApp API | 16.7% | 1.9% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Landing Page | 50.0% | 1.9% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Zapier | 83.3% | 5.9% | breathe | 2.9 px/s | ±11 px | 0.11 |
| WordPress | 16.7% | 24.3% | breathe | 3.2 px/s | ±11 px | 0.07 |
| Brand Kit | 50.0% | 24.3% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 12.5% | 1.9% | cross | 1.2 px/s | ±21 px | 0.10 |
| Copywriting | 37.5% | 3.6% | cross | 1.3 px/s | ±21 px | 0.12 |
| Next.js | 62.5% | 2.5% | cross | 1.5 px/s | ±21 px | 0.13 |
| Analytics | 87.5% | 4.2% | cross | 1.6 px/s | ±21 px | 0.15 |
| Shopify | 12.5% | 93.6% | cross | 1.2 px/s | ±21 px | 0.10 |
| Copywriting | 37.5% | 96.4% | cross | 1.3 px/s | ±21 px | 0.12 |
| Next.js | 62.5% | 94.6% | cross | 1.5 px/s | ±21 px | 0.13 |
| Analytics | 87.5% | 97.4% | cross | 1.6 px/s | ±21 px | 0.15 |
| WhatsApp API | 25.0% | 23.0% | breathe | 0.7 px/s | ±3 px | 0.08 |
| Landing Page | 75.0% | 23.0% | breathe | 0.7 px/s | ±3 px | 0.10 |
| Zapier | 25.0% | 41.9% | breathe | 0.8 px/s | ±3 px | 0.11 |

</details>

### Band 3 — band 02

11 words on desktop, 5 on a phone: 4 in the top margin, 4 in the bottom margin, 3 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 13.5% | 4.2% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 38.5% | 15.8% | cross | 5.6 px/s | ±79 px | 0.12 |
| WhatsApp API | 63.5% | 8.4% | cross | 6.2 px/s | ±79 px | 0.13 |
| Landing Page | 88.5% | 20.0% | cross | 6.8 px/s | ±79 px | 0.15 |
| Canva | 13.5% | 86.2% | cross | 5.1 px/s | ±79 px | 0.10 |
| SEO | 38.5% | 92.0% | cross | 5.6 px/s | ±79 px | 0.12 |
| WhatsApp API | 63.5% | 88.3% | cross | 6.2 px/s | ±79 px | 0.13 |
| Landing Page | 88.5% | 94.1% | cross | 6.8 px/s | ±79 px | 0.15 |
| Analytics | 50.0% | 4.1% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Figma | 83.3% | 4.1% | breathe | 3.1 px/s | ±11 px | 0.10 |
| Google Ads | 16.7% | 13.1% | breathe | 3.4 px/s | ±11 px | 0.11 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 28.6% | 4.1% | cross | 1.4 px/s | ±21 px | 0.10 |
| SEO | 78.6% | 11.7% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 78.6% | 95.4% | cross | 1.5 px/s | ±21 px | 0.12 |
| Analytics | 75.0% | 4.3% | breathe | 0.8 px/s | ±3 px | 0.08 |
| Figma | 25.0% | 13.6% | breathe | 0.8 px/s | ±3 px | 0.10 |

</details>

### Band 4 — band 4

10 words on desktop, 3 on a phone: 3 in the top margin, 3 in the bottom margin, 2 in the side gutter, 2 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 15.7% | 4.4% | cross | 5.8 px/s | ±79 px | 0.12 |
| Next.js | 49.0% | 14.7% | cross | 6.4 px/s | ±79 px | 0.14 |
| Analytics | 82.3% | 8.1% | cross | 7.1 px/s | ±79 px | 0.16 |
| Copywriting | 15.7% | 81.0% | cross | 5.8 px/s | ±79 px | 0.12 |
| Next.js | 49.0% | 89.9% | cross | 6.4 px/s | ±79 px | 0.14 |
| Analytics | 82.3% | 84.2% | cross | 7.1 px/s | ±79 px | 0.16 |
| GA4 | 12.1% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| GA4 | 87.9% | 50.0% | rise | 7.1 px/s | ±23 px | 0.16 |
| Landing Page | 50.0% | 4.3% | breathe | 3.2 px/s | ±11 px | 0.10 |
| Zapier | 16.7% | 13.6% | breathe | 3.5 px/s | ±11 px | 0.12 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Copywriting | 21.4% | 5.0% | cross | 1.6 px/s | ±21 px | 0.12 |
| Next.js | 71.4% | 10.8% | cross | 1.7 px/s | ±21 px | 0.14 |
| Landing Page | 71.4% | 92.2% | cross | 1.7 px/s | ±21 px | 0.14 |

</details>

### Band 5 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 8.3% | 4.4% | cross | 3.7 px/s | ±79 px | 0.11 |
| WhatsApp API | 25.0% | 10.4% | cross | 4.1 px/s | ±79 px | 0.11 |
| Landing Page | 41.7% | 6.6% | cross | 4.5 px/s | ±79 px | 0.11 |
| Zapier | 58.3% | 12.6% | cross | 4.9 px/s | ±79 px | 0.11 |
| WordPress | 75.0% | 8.7% | cross | 5.3 px/s | ±79 px | 0.11 |
| Brand Kit | 91.7% | 4.9% | cross | 3.7 px/s | ±79 px | 0.11 |
| Figma | 16.7% | 4.3% | breathe | 2.0 px/s | ±11 px | 0.08 |
| Google Ads | 50.0% | 4.3% | breathe | 2.3 px/s | ±11 px | 0.08 |
| GA4 | 83.3% | 4.3% | breathe | 2.5 px/s | ±11 px | 0.08 |
| Reels | 16.7% | 13.6% | breathe | 2.7 px/s | ±11 px | 0.08 |
| Framer | 50.0% | 13.6% | breathe | 1.8 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| SEO | 8.3% | 2.2% | cross | 1.0 px/s | ±21 px | 0.11 |
| Google Ads | 41.7% | 2.5% | cross | 1.2 px/s | ±21 px | 0.11 |
| Meta Ads | 75.0% | 2.9% | cross | 1.4 px/s | ±21 px | 0.11 |

</details>

## contact.html

The shortest page: three bands and a form in the middle. Words stay out of the form entirely, above and below it.

### Band 1 — page hero

11 words on desktop, 5 on a phone: 4 in the top margin, 3 in the bottom margin, 1 in the side gutter, 3 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 11.5% | 3.7% | cross | 3.7 px/s | ±79 px | 0.12 |
| Canva | 36.5% | 16.2% | cross | 4.1 px/s | ±79 px | 0.14 |
| SEO | 61.5% | 8.2% | cross | 4.5 px/s | ±79 px | 0.16 |
| WhatsApp API | 86.5% | 20.8% | cross | 4.9 px/s | ±79 px | 0.19 |
| Next.js | 36.5% | 93.5% | cross | 4.1 px/s | ±79 px | 0.14 |
| Analytics | 61.5% | 90.8% | cross | 4.5 px/s | ±79 px | 0.16 |
| Figma | 86.5% | 95.1% | cross | 4.9 px/s | ±79 px | 0.19 |
| Reels | 84.0% | 75.0% | rise | 4.9 px/s | ±23 px | 0.19 |
| Next.js | 16.7% | 3.7% | breathe | 2.0 px/s | ±11 px | 0.10 |
| Analytics | 50.0% | 3.7% | breathe | 2.3 px/s | ±11 px | 0.12 |
| Figma | 83.3% | 3.7% | breathe | 2.5 px/s | ±11 px | 0.13 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Meta Ads | 21.4% | 6.4% | cross | 1.0 px/s | ±21 px | 0.12 |
| Canva | 71.4% | 20.7% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 71.4% | 92.7% | cross | 1.1 px/s | ±21 px | 0.14 |
| Next.js | 75.0% | 6.7% | breathe | 0.6 px/s | ±3 px | 0.10 |
| Analytics | 25.0% | 21.1% | breathe | 0.6 px/s | ±3 px | 0.12 |

</details>

### Band 2 — band 01

17 words on desktop, 7 on a phone: 7 in the top margin, 5 in the bottom margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 7.1% | 2.6% | cross | 4.4 px/s | ±79 px | 0.10 |
| Copywriting | 21.4% | 8.2% | cross | 4.9 px/s | ±79 px | 0.12 |
| Next.js | 35.7% | 4.6% | cross | 5.4 px/s | ±79 px | 0.13 |
| Analytics | 50.0% | 10.1% | cross | 5.9 px/s | ±79 px | 0.15 |
| Figma | 64.3% | 6.6% | cross | 6.4 px/s | ±79 px | 0.10 |
| Google Ads | 78.6% | 3.1% | cross | 4.4 px/s | ±79 px | 0.12 |
| GA4 | 92.9% | 8.6% | cross | 4.9 px/s | ±79 px | 0.13 |
| WhatsApp API | 25.0% | 93.9% | cross | 4.9 px/s | ±79 px | 0.12 |
| Landing Page | 41.7% | 90.5% | cross | 5.4 px/s | ±79 px | 0.13 |
| Zapier | 58.3% | 95.9% | cross | 5.9 px/s | ±79 px | 0.15 |
| WordPress | 75.0% | 92.4% | cross | 6.4 px/s | ±79 px | 0.10 |
| Brand Kit | 91.7% | 89.0% | cross | 4.4 px/s | ±79 px | 0.12 |
| WhatsApp API | 16.7% | 2.6% | breathe | 2.4 px/s | ±11 px | 0.08 |
| Landing Page | 50.0% | 2.6% | breathe | 2.7 px/s | ±11 px | 0.10 |
| Zapier | 83.3% | 8.2% | breathe | 2.9 px/s | ±11 px | 0.11 |
| WordPress | 16.7% | 89.4% | breathe | 3.2 px/s | ±11 px | 0.07 |
| Brand Kit | 50.0% | 89.4% | breathe | 2.2 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Shopify | 10.0% | 1.6% | cross | 1.2 px/s | ±21 px | 0.10 |
| Copywriting | 30.0% | 3.5% | cross | 1.3 px/s | ±21 px | 0.12 |
| Next.js | 50.0% | 2.3% | cross | 1.5 px/s | ±21 px | 0.13 |
| Analytics | 70.0% | 4.1% | cross | 1.6 px/s | ±21 px | 0.15 |
| Figma | 90.0% | 2.9% | cross | 1.7 px/s | ±21 px | 0.10 |
| WhatsApp API | 37.5% | 97.5% | cross | 1.3 px/s | ±21 px | 0.12 |
| GA4 | 87.5% | 98.0% | cross | 1.6 px/s | ±21 px | 0.15 |

</details>

### Band 3 — footer

11 words on desktop, 3 on a phone: 6 in the top margin, 5 in the gap between blocks. Opacity is set per word so the near layer reads and the far one fades; the gap words are the dimmest.

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 9.3% | 4.4% | cross | 5.1 px/s | ±79 px | 0.11 |
| SEO | 26.0% | 10.4% | cross | 5.6 px/s | ±79 px | 0.11 |
| WhatsApp API | 42.6% | 6.6% | cross | 6.2 px/s | ±79 px | 0.11 |
| Landing Page | 59.3% | 12.6% | cross | 6.8 px/s | ±79 px | 0.11 |
| Zapier | 76.0% | 8.7% | cross | 7.3 px/s | ±79 px | 0.11 |
| WordPress | 92.7% | 4.9% | cross | 5.1 px/s | ±79 px | 0.11 |
| Analytics | 16.7% | 4.3% | breathe | 2.8 px/s | ±11 px | 0.08 |
| Figma | 50.0% | 4.3% | breathe | 3.1 px/s | ±11 px | 0.08 |
| Google Ads | 83.3% | 4.3% | breathe | 3.4 px/s | ±11 px | 0.08 |
| GA4 | 16.7% | 13.6% | breathe | 3.7 px/s | ±11 px | 0.08 |
| Reels | 50.0% | 13.6% | breathe | 2.5 px/s | ±11 px | 0.08 |

<details><summary>Phone set (390 wide)</summary>

| Word | x | y | Motion | Speed | Drift | Opacity |
| --- | --- | --- | --- | --- | --- | --- |
| Canva | 11.9% | 2.2% | cross | 1.4 px/s | ±21 px | 0.11 |
| SEO | 28.6% | 3.1% | cross | 1.5 px/s | ±21 px | 0.11 |
| React | 78.6% | 2.9% | cross | 2.0 px/s | ±21 px | 0.11 |

</details>

## Changing it later

Edit `float-plan.js` directly: move a word's `x`/`y`, change its `d`, raise `s` for a faster word, `a` for a longer drift, `o` for more presence. Any position that would fall behind content shows up in the audit described below, so keep each word inside the band's breathing space or gaps.

To re-plan after a layout change, open a page and run `tools/plan-float-layer.js` in the console at 1440x900 and at 390x844, then paste both results into `float-plan.js`.


# DESIGN.md — "The Proof Sheet"

**Mode:** Experience (portfolio). The work leads; the interface recedes.

**Idea:** A graphic designer who is also an engineer. The site borrows the language of the print shop:
uncoated paper, press-black ink, crop marks, registration targets and CMYK chips.
Process magenta is the one loud colour. Cyan belongs to the engineering side (the dark "Off the canvas" section).

## Tokens

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F4EFE6` | page background |
| `--paper-2` | `#EBE4D7` | image wells |
| `--ink` | `#17140F` | text, rules, primary buttons |
| `--ink-2` | `#4A443B` | body copy |
| `--ink-3` | `#6D665A` | meta labels |
| `--magenta` | `#D6136F` | the accent: periods, hover, marquee, CTA (5.9:1 on paper) |
| `--magenta-deep` | `#B00C5A` | small magenta text, errors |
| `--cyan` / `--cyan-bright` | `#0B8FB3` / `#4CC6E6` | engineering section only |
| `--yellow` | `#F2C200` | CMYK chip, marquee stars |
| `--night` | `#14120E` | dark section and footer |

## Type

- **Bricolage Grotesque Variable** for display and body. The `wdth` axis does the work: 85–90 for display, 100 for body.
  Headings use tight negative tracking.
- **IBM Plex Mono** for labels, indices, dates and tags (the "spec sheet" voice).
- Every section title ends in a magenta period (or cyan in the robotics section).

## Ornament rules

- Crop marks frame photographs only (`<CropFrame>`).
- Registration marks are small inline glyphs (greeting, project cards).
- The CMYK bar appears once, in the hero.
- Hairline rules (1px ink) structure lists. No cards with shadows; no rounded image corners.

## Motion

- Hero letters rise in sequence, and the magenta period pops last.
- Sections fade up once on scroll (`data-reveal`).
- The discipline marquee pauses on hover.
- Everything is switched off under `prefers-reduced-motion`.

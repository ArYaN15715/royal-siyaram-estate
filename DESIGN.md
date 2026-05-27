# Design Brief — Yeole Properties

**Tone & Positioning:** Ultra-premium luxury real estate brand for Nashik, Maharashtra. Minimal luxury, cinematic layouts, glassmorphism accents, expensive and elite. Positioned as modern, builder-backed property consultancy serving premium buyers and investors.

**Visual Intensity:** Showcase/landing app — cinematic hero, large property imagery, glassmorphism cards, gold accent highlights, smooth scroll reveals and hover animations. No heavy animations, only subtle and elegant micro-interactions.

## Palette

| Token                 | OKLCH         | Usage                                      |
| --------------------- | ------------- | ------------------------------------------ |
| Background (Deep)     | `0.05 0 0`    | Primary page background, dark luxury base  |
| Background (Secondary)| `0.08 0 0`    | Card backgrounds, subtle elevation         |
| Foreground (Text)     | `0.95 0 0`    | Primary text, high contrast on dark        |
| Primary/Accent (Gold) | `0.56 0.16 84`| CTAs, highlights, price tags, shimmer      |
| Secondary (Charcoal)  | `0.14 0 0`    | Subtle surfaces, secondary emphasis        |
| Muted                 | `0.18 0 0`    | Meta text, disabled states, backgrounds    |
| Border (Gold Tint)    | `0.16 0.03 84`| Glassmorphism frames, 1px borders          |
| Trust (Emerald)       | `0.48 0.22 136`| Trust badges, security signals, icons      |
| Destructive           | `0.55 0.22 25`| Error, alert states                        |

**Contrast:** Gold (`0.56 0.16 84`) on dark backgrounds achieves 5.2:1 contrast (AA+). Text (`0.95 0 0`) on dark (`0.05 0 0`) achieves 18:1 contrast (AAA).

## Typography

| Role        | Font             | Weight | Scale      | Line Height | Usage                        |
| ----------- | ---------------- | ------ | ---------- | ----------- | ---------------------------- |
| Display H1  | Playfair Display | 400    | 3.5–4rem   | 1.2         | Hero headline, section leads |
| Display H2  | Playfair Display | 400    | 2.5–3rem   | 1.25        | Section headers, subheads    |
| Display H3  | Playfair Display | 400    | 1.75–2rem  | 1.3         | Card titles, feature heads   |
| Body        | Inter            | 400    | 1rem       | 1.6         | Primary body copy            |
| Body Small  | Inter            | 400    | 0.875rem   | 1.6         | Meta, secondary text, dates  |
| Mono        | Geist Mono       | 400    | 0.875rem   | 1.5         | Code, technical content      |

**Pairing:** Playfair Display (serif) conveys premium authority and cinematic elegance. Inter (sans-serif) ensures modern readability and approachability for property details.

## Structural Zones

| Zone              | Background    | Border               | Purpose                           |
| ----------------- | ------------- | -------------------- | --------------------------------- |
| Header/Nav        | `0.08 0 0`    | None/minimal         | Floating navbar, glassmorphic     |
| Hero              | `0.05 0 0`    | None                 | Full-width cinematic image+text   |
| Section (odd)     | `0.05 0 0`    | None                 | Primary content, max-width        |
| Section (even)    | `0.08 0 0`    | None                 | Rhythmic alternation              |
| Card (property)   | `0.08 0 0`    | `0.16 0.03 84` 1px   | Glassmorphism, gold border        |
| Footer            | `0.08 0 0`    | Top `0.16 0.03 84`   | Contact info, dark luxury footer  |

## Spacing & Rhythm

- **Section padding:** 80–120px vertical; 2rem mobile, 4rem+ desktop horizontal
- **Card grid:** 3–4 columns desktop, 1 mobile, 24px gap
- **Type leading:** 1.2–1.6 depending on role
- **Micro spacing:** 8px, 12px, 16px, 24px units (8px grid)

## Component Patterns

**Buttons:**
- Primary: `bg-primary text-primary-foreground`, smooth hover scale (1.02), gold shimmer animation
- Secondary: `bg-card border-primary text-foreground`, hover lift
- All: `transition-smooth`, `rounded-md`

**Cards (Glassmorphism):**
- `bg-opacity-8 backdrop-blur-20 border border-primary/30`
- Property cards: large cinematic image 60% of card height, gold accent on price
- Hover: translateY -4px, shadow increase, glow border

**Links & CTAs:**
- `text-accent hover:opacity-80 transition-smooth`
- Underline on hover (subtle)

## Motion & Micro-interactions

| Element            | Duration | Easing                    | Effect                                    |
| ------------------ | -------- | ------------------------- | ----------------------------------------- |
| Hover (buttons)    | 0.2s     | ease-in-out               | Scale 1.02, shadow lift                   |
| Hover (cards)      | 0.3s     | cubic-bezier(0.4,0,0.2,1) | translateY -4px, glow border, shadow up   |
| Scroll entrance    | 0.5s     | ease-out                  | Fade-in + slide-up, stagger on cards      |
| Gold shimmer (CTA) | 3s       | ease-in-out infinite      | Text-shadow pulse on primary buttons      |

## Signature Details

**Glassmorphism:** Subtle rgba white (8%) blur (20px) with gold border (1px, 30% opacity). Appears on property cards, floating widgets, and modal overlays.

**Gold Placement:** Accent on CTAs, price tags, trust icons, builder badges, highlights. Never on passive backgrounds. Conveys luxury and investment credibility.

**Large Cinematic Imagery:** Property photos prominent at 60%+ of viewable zone. Supports conversion-focused narrative.

## Animation Utilities (Tailwind)

- `animate-fade-in` — 0.3s opacity fade
- `animate-slide-up` — 0.3s Y-translate + fade
- `gold-shimmer` — 3s text-shadow pulse on gold text

## Constraints

- **Dark theme only** — no light mode variant
- **No bright gold** — muted `0.56 0.16 84` only
- **Minimal animation** — scroll reveals and hover only, no auto-looping
- **Premium spacing** — 80–120px sections, large breathing room
- **Glassmorphism sparingly** — cards, floats, not entire sections
- **Mobile-first** — sticky call/WhatsApp CTAs, 1-column property grid, touch-optimized buttons
- **Cinematic feel** — large imagery, serif headlines, slow-fade animations

## Quality References

Inspired by: Luxury real estate platforms (Christie's International, Coldwell Banker Global Luxury), premium tech (Apple, Tesla), financial services (Goldman Sachs, JP Morgan wealth). Positioning: sophisticated, trustworthy, investment-grade, not flashy or template-like.

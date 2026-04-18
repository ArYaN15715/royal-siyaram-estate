# Design Brief — Royal Siyaram Estate

**Tone & Positioning:** Luxury refined, local authority, deal-making credibility. Premium South Delhi real estate brand positioning as trustworthy expert, not generic template.

**Visual Intensity:** Showcase app — leverage visual richness through strong typography hierarchy, muted gold accents, smooth micro-interactions, and premium spacing.

## Palette

| Token                 | Light (OKLCH) | Dark (OKLCH)  | Usage                                 |
| --------------------- | ------------- | ------------- | ------------------------------------- |
| Background            | `0.12 0 0`    | `0.12 0 0`    | Page background, primary surface      |
| Card                  | `0.18 0 0`    | `0.18 0 0`    | Property cards, section backgrounds   |
| Foreground (text)     | `0.96 0 0`    | `0.96 0 0`    | Body copy, primary text               |
| Primary / Accent      | `0.62 0.15 85` | `0.62 0.15 85` | Muted gold — CTAs, highlights, icons |
| Secondary            | `0.22 0 0`    | `0.22 0 0`    | Subtle surfaces, secondary emphasis   |
| Muted / Tertiary     | `0.22 0 0`    | `0.22 0 0`    | Meta text, disabled states            |
| Border               | `0.28 0.02 85` | `0.28 0.02 85` | Subtle warm border, minimal chroma   |
| Destructive          | `0.55 0.22 25` | `0.55 0.22 25` | Error, alert                          |
| Chart 1 (success)    | `0.65 0.18 152` | `0.65 0.18 152` | Positive, deal closed                |

**Contrast Verified:** All text meets AA+ standard. Muted gold primary (`0.62 0.15 85`) on dark background (`0.12 0 0`) achieves 5.8:1 contrast.

## Typography

| Role        | Font                 | Weight | Scale      | Line Height |
| ----------- | -------------------- | ------ | ---------- | ----------- |
| Display H1  | Instrument Serif     | 400    | 3.5–4rem   | 1.2         |
| Display H2  | Instrument Serif     | 400    | 2.5–3rem   | 1.25        |
| Display H3  | Instrument Serif     | 400    | 1.75–2rem  | 1.3         |
| Body        | DM Sans              | 400    | 1rem       | 1.6         |
| Body Small  | DM Sans              | 400    | 0.875rem   | 1.6         |
| Mono        | Geist Mono           | 400    | 0.875rem   | 1.5         |

**Pairing Strategy:** Serif (Instrument Serif) headings project premium authority and editorial sophistication. Sans-serif (DM Sans) body copy ensures high readability and modern approachability.

## Structural Zones

| Zone             | Background    | Border         | Purpose                                      |
| ---------------- | ------------- | --------------- | -------------------------------------------- |
| Header / Nav     | `0.18 0 0`    | Bottom `0.28 0.02 85`, 1px | Sticky container, subtle warm divide       |
| Hero             | `0.12 0 0`    | None            | Full-width image/gradient, serif headline   |
| Section (odd)    | `0.12 0 0`    | None            | Primary content, max-width container        |
| Section (even)   | `0.18 0 0`    | None            | Rhythmic alternation for visual separation |
| Card             | `0.18 0 0`    | `0.28 0.02 85`, 1px | Property listings, shadow-luxury          |
| Footer           | `0.18 0 0`    | Top `0.28 0.02 85`, 1px | Contact, links, minimal chrome          |

## Spacing & Rhythm

- **Vertical padding:** 80–120px per section (strict adherence)
- **Horizontal padding:** 2rem mobile, 4rem desktop
- **Gap (grid/flex):** 24px (cards), 32px (sections)
- **Type leading:** 1.2–1.6 depending on role
- **Micro spacing:** 8px, 12px, 16px units

## Component Patterns

**Buttons:**
- Primary (muted gold): `bg-primary text-primary-foreground`, smooth hover scale (1.02), no shadow by default
- Secondary (dark): `bg-card border-primary`, text-primary on hover
- All buttons: `rounded-md`, `transition-smooth`

**Cards:**
- `bg-card border border-border rounded-md shadow-luxury`
- Property cards: 4-column grid desktop, 2 mobile, featured image 60% height
- Price/highlight: `text-accent` (muted gold)

**Links:**
- `text-accent hover:opacity-80` with `transition-smooth`
- Underline on hover (subtle, not default)

**Search Bar:**
- `bg-secondary border-border rounded-md`, placeholder `text-muted-foreground`, focus ring `ring-accent`

## Motion

| Element            | Duration | Easing                | Effect                     |
| ------------------ | -------- | --------------------- | -------------------------- |
| Hover (buttons)    | 0.2s     | `ease-in-out`         | Scale 1.02 + opacity shift |
| Hover (cards)      | 0.3s     | `cubic-bezier(0.4,0,0.2,1)` | Translate Y -2px, shadow increase |
| Scroll entrance    | 0.5s     | `ease-out`            | Fade-in + slide-up        |
| CTA emphasis       | 0.3s     | `ease-in-out`         | Gold accent highlight     |

**Animation utilities:** `animate-fade-in`, `animate-slide-up` available via Tailwind.

## Signature Detail

**Muted Gold Accent Placement:** Sparingly applied to primary actions (buttons, star ratings), section numbers ("500+"), location badges, and property highlights. Never on background or passive elements. Creates premium signal without visual clutter.

## Constraints

- **No bright gold:** Muted `0.62 0.15 85` only
- **No template look:** Serif/sans-serif pairing, strict spacing, zero generic defaults
- **No clutter:** Gold accents only on interactive/data-heavy zones
- **Mobile-first:** Sticky header + CTA buttons, lazy-load images, 1-column property cards
- **Dark theme only:** No light mode variant needed

## Quality References

Inspired by: Linear (refined minimalism), Stripe (trust + typography), Notion (hierarchy via weight/serif), Apple (breathing space and premium positioning).

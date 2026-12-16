# SellerFlow Presentation — General Prompt

> Give this prompt to an AI to recreate the presentation engine and slide deck from scratch.

---

## What to build

A cinematic, full-screen slide deck for a university project defense (PFE / soutenance). The product is **SellerFlow** — an all-in-one shop management app for small Moroccan businesses. The presentation tells a story: it opens with a shopkeeper's nightly problem (cash doesn't match), introduces the product, walks through every module, shows the team, and ends with a live demo plan and closing.

The deck runs in the browser as a React SPA. No PowerPoint, no PDF. It must feel like a product launch keynote — dark, cinematic, animated — not like slides.

---

## Tech stack

| Tool | Why |
|---|---|
| **Vite** | Dev server + build. Port 4173. Relative base `./` so it works from any folder |
| **React 19** | UI |
| **Tailwind CSS v4** | Styling. No config file — use `@theme` in `index.css` for tokens. Plugin: `@tailwindcss/vite` |
| **Motion (framer-motion successor)** | Every animation: entrance, exit, counting numbers, morphing SVG paths |
| **Lucide React** | Icons |
| **Inter Variable** (`@fontsource-variable/inter`) | Primary typeface |
| **Caveat** (`@fontsource/caveat`) | Handwriting accent |
| **simple-icons** | Technology brand logos (Next.js, NestJS, PostgreSQL, etc.) |

---

## Color palette

Define as CSS custom properties inside `@theme {}` in `index.css`:

```
--color-ink:    #0b0e1a    // deepest dark
--color-night:  #131725    // dark surface
--color-panel:  #181e34    // card/panel bg
--color-brand:  #5048e4    // primary blue-violet
--color-violet: #763eeb    // secondary purple
--color-lilac:  #a998fa    // muted purple — labels, eyebrows, roles
--color-arrow:  #f59e2b    // gold/amber — CTAs, progress, focus rings
--color-money:  #3fd934    // green — financial positive
--color-alert:  #ff5d6c    // red — danger, discrepancies
--color-paper:  #f4ecd8    // warm off-white (notebook feel)
--color-mist:   #bec8d5    // cool grey — secondary text
```

Root background: `#07080f`. Default text: `#f1f5f9`.

### Gradient text

- `.flow-text` — `linear-gradient(100deg, #7d74ff, #a45cff)`, italic, `background-clip: text`
- `.gold-text` — `linear-gradient(100deg, #ffc24d, #f0713c)`, `background-clip: text`

---

## Typography

| Class | Font | Weight | Letter-spacing | Line-height | Notes |
|---|---|---|---|---|---|
| body | Inter Variable | normal | normal | normal | `-webkit-font-smoothing: antialiased` |
| `.display` | Inter | 800 | `-0.045em` | `0.98` | Big headlines, 76–250px |
| `.eyebrow` | Inter | 700 | `0.32em` | — | 20px, uppercase, `color: lilac` |
| `.tnum` | Inter | — | — | — | `font-variant-numeric: tabular-nums` |
| handwriting | Caveat | — | — | — | Cursive accent for annotations |

---

## Canvas

Every slide is a **1920 × 1080** fixed canvas. The canvas is centered in the viewport and scaled uniformly using `ResizeObserver`:

```
scale = Math.min(container.width / 1920, container.height / 1080)
transform: translate(-50%, -50%) scale(${scale})
```

This guarantees pixel-perfect layout at any screen size.

---

## Backdrop system (per slide)

Each slide defines `bg: [base, radialA, radialB]` — three color values.

The backdrop renders four layers:

1. **Solid base** — a deep near-black (e.g. `#06070c`, `#0b0a10`, `#0a0c16`)
2. **Two radial gradient orbs** — large circles (1300–1400px), positioned top-left and bottom-right, using the slide's accent colors at low opacity (0.08–0.55). They drift slightly per slide index: `x: (index % 3) * 420` and `x: -(index % 4) * 300`
3. **A "flow line"** — one animated SVG cubic bezier path per slide (3 cubic segments, `M C C C`). Colors: `#f59e2b`, `#ff5d6c`, `#7d74ff`, `#a45cff`, `#ec4899`. Opacity 0.14–0.55. Early slides (problem act) have tangled, chaotic paths. Later slides (solution act) have calm, nearly-horizontal paths
4. **Film grain** — inline SVG `feTurbulence` fractal noise, `opacity: 0.09`, `mix-blend-mode: overlay`

A **logo mark** (the app icon) is a single `<img>` that persists across all slides and animates position/size: hidden on slides 1–3, large reveal on slide 4, then sits in the top-right corner for the rest.

---

## Slide transitions

Six named transitions. Each slide declares which one it uses. Motion handles enter/exit:

| Name | Initial state | Animate to |
|---|---|---|
| `fade` | `opacity: 0` | `opacity: 1` |
| `iris` | `clipPath: circle(0% at 50% 50%)` | `clipPath: circle(120% at 50% 50%)` |
| `wipe` | `clipPath: polygon(100% 0, 100% 0, 100% 100%, 100% 100%)` | `clipPath: polygon(-30% 0, 100% 0, 100% 100%, 0% 100%)` |
| `zoom` | `opacity: 0, scale: 1.16, blur(18px)` | `opacity: 1, scale: 1, blur(0)` |
| `rise` | `opacity: 0, y: 220` | `opacity: 1, y: 0` |
| `slide` | `opacity: 0, x: 420` | `opacity: 1, x: 0` |

**Exit** (all): `opacity: 0, scale: 0.94` over 0.55s.
**Transition curve**: `[0.76, 0, 0.18, 1]`, duration 1.05s, delay 0.2s.
**Reduced motion**: falls back to plain `fade`, 0.2–0.3s.

---

## Animation toolkit

A shared `ui/kit.tsx` with reusable animation primitives:

### Master easing
```ts
const EASE = [0.16, 1, 0.3, 1];
```
Used in every component below.

### `Reveal` — word-by-word text entrance
Words split by space. Each word is in an `overflow-hidden` mask. Words animate from `y: 115%, rotate: 4` to `y: 0, rotate: 0`. Stagger: 0.07s between words. Duration: 0.95s.

### `Fade` — fade-in with upward drift + blur
Animate from `opacity: 0, y: 30, blur(10px)` to `opacity: 1, y: 0, blur(0)`. Duration: 0.9s.

### `Count` — animated number counter
Uses Motion's `animate()` to count from one number to another. Displays with `toLocaleString('en-US')` and tabular nums. Duration: 1.2s.

### `useSequence` — timed phase counter
Advances through `length` phases, each `interval` ms apart, starting after `start` ms. Reduced motion jumps to the last phase.

### `Avatar` — circular gradient avatar
Displays initials in a circle with `linear-gradient(140deg, tint[0], tint[1])`.

### `SpeakerTag` — glassmorphic pill identifying who is speaking
Pill with avatar + name + role. `border-white/12`, `bg-white/[.05]`. Slides in from left.

### `Sample` — watermark
"Illustrative sample data" text at bottom-right, 15px, `text-white/35`.

---

## CSS animations

```css
@keyframes bob    { 0%,100% { translate: 0 0 } 50% { translate: 0 -14px } }  /* 7s infinite */
@keyframes blink  { 50% { opacity: 0 } }  /* 1s steps(1) infinite */
@keyframes marquee { to { translate: -50% 0 } }
.reduce *, .reduce *::before, .reduce *::after { animation: none !important; }
```

---

## Card and surface patterns

- **Glassmorphic card**: `border border-white/10 bg-white/[.06]`, `rounded-[18px]` or `rounded-[22px]`
- **Accent card**: solid gradient bg, e.g. `linear-gradient(140deg, #f59e2b, #f0713c)` with white text
- **Floating control bar**: `border border-white/10 bg-black/65 rounded-full`
- **Dividers**: `bg-white/15` or `bg-white/20`, 1px
- **Focus ring**: `outline: 3px solid var(--color-arrow); outline-offset: 4px`

---

## Slide layout conventions

- **Side padding**: `px-[120px]`
- **Top padding**: `pt-[80px]`
- **Speaker tag**: `absolute left-[120px] top-[48px]`
- **Headline**: `.display` class, 76–250px depending on importance
- **Secondary text**: 18–34px, `text-mist`
- **Sample watermark**: `absolute bottom-[46px] right-[60px]`, 15px

---

## Deck data model

```ts
type Transition = 'fade' | 'iris' | 'wipe' | 'zoom' | 'rise' | 'slide';
type Slide = {
  title: string;
  Component: ComponentType<{ step: number }>;
  enter: Transition;
  bg: [string, string, string];   // [solidBase, radialA, radialB]
  seconds: number;                // planned speaking time
  notes: string[];                // one per step — also the speaker script
  speaker?: MemberId | MemberId[];  // who speaks; array = one per step
};
```

Each slide is a React component that receives `step: number`. Steps advance within a slide (one per speaker note). Arrow keys / Space navigate forward; Backspace goes back. Steps within a slide advance first, then move to the next slide.

---

## Navigation and controls

**Keyboard:**
| Key | Action |
|---|---|
| `→` Space PageDown | Next step/slide |
| `←` Backspace PageUp | Previous |
| Home / End | First / last slide |
| F | Fullscreen |
| P | Open presenter window |
| N | Toggle speaker notes panel |
| M | Toggle reduced motion |
| R | Restart |
| ? | Keyboard help |

**Touch:** swipe left/right with 50px threshold.

**Progress bar:** one segment per slide at the bottom. The current slide's segment fills proportionally by step.

**Chrome:** a floating control bar (bottom-left) that auto-hides after 2.6s of mouse inactivity. Contains: prev, counter (e.g. "5/18"), next, restart, presenter, notes, motion toggle, fullscreen, help.

---

## Presenter mode

Opened in a second window via `?presenter` query param. Two-column layout:

- **Left**: current slide preview, next slide preview (both rendered at reduced motion as static thumbnails)
- **Right**: elapsed timer (clickable to pause), planned timing per slide, speaker handover cue ("Next click: hand over to Soufiane"), speaker notes with the current step highlighted, navigation buttons

Synced with the audience window via `BroadcastChannel('sellerflow-deck')`. Either window can drive navigation.

---

## Team data

Five team members, each with: `id`, `name`, `first`, `initials`, `role`, `built` (what they contributed), `tint` (avatar gradient pair).

| Person | Role | Gradient |
|---|---|---|
| Yahya | Product Owner | `#5546e5 → #763eeb` (violet) |
| Oussama | Project Manager | `#f59e2b → #f0713c` (gold-orange) |
| Soufiane | Tech Lead | `#0d9488 → #14b8a6` (teal) |
| Naoufal | Developer | `#4f46e5 → #a998fa` (indigo-lilac) |
| Ayoub | Developer | `#be185d → #f472b6` (pink) |

---

## Narrative structure (18 slides)

### Act 1 — The Problem (slides 1–3)
Cinematic storytelling. No product yet. Dark, tense. Transitions: fade, zoom, slide.
1. **Opening** — "It's 9:47 PM. The last customer just left." Clock ticking. Notebook says 1845 MAD, drawer says 1690. "Where did 155 dirhams go?"
2. **The Problem** — Scattered tools: notebook, chat, spreadsheet. Each one fails.
3. **What's Missing** — Four simple questions an owner can't answer. "One place where everything agrees."

### Act 2 — The Reveal (slide 4)
4. **One sale updates everything** — SellerFlow logo lands with a glow burst. "The cashier records it once." Stock, cash, accounting all update.

### Act 3 — The Solution (slides 5–15)
Each slide is a module or capability. Speaker tags rotate between team members based on who built what.
5. Management first, online store next
6. Technologies (Next.js, NestJS, PostgreSQL, Tailwind, JWT, Groq, ModSecurity, Vault, Docker)
7. Architecture (WAF → frontend/backend → Vault/DB/external)
8. How five people built it (branching, PRs, CI → Discord, code review)
9. Inventory, caisse, sales (stock, checkout, refunds, concurrency locks)
10. Sign-up to working team (auth, org, invitations, online status)
11. Permissions (401/403/ownership, role matrix, backend enforcement)
12. Three kinds of accounting (general/cost/financial, 97/97 results match)
13. Security: WAF and Vault (HTTPS, injection blocking, rate limiting, secret storage)
14. Numbers to answers (AI assistant, dashboard, landing page, super-admin)
15. Daily operations (purchases, receipts, settings, i18n, backups, health)

### Act 4 — Proof (slides 16–18)
16. **Live demo** — Six steps following "one shirt": sign-in → purchase → sell → dashboard+AI → accounting → WAF attack blocked. Five speakers each take a step.
17. **18 modules, 26 points** — Score breakdown by category.
18. **Closing** — "Manage the business today. Open the online store tomorrow. Thank you."

---

## Design principles

1. **Dark-first**: every surface is near-black. Color comes from accent glows and gradients, never from light backgrounds
2. **Cinematic motion**: nothing just appears. Everything reveals, rises, fades, counts, or morphs
3. **One story**: the deck is a narrative, not a list. It opens with empathy, builds tension, then resolves it with the product
4. **Reduced motion respect**: every animation degrades to a simple fade. A `.reduce` class kills CSS animations. The `useSequence` hook jumps to the final state
5. **Speaker awareness**: each slide knows who is speaking. The presenter window shows handover cues
6. **Fixed canvas**: design once at 1920×1080, scale everywhere. No responsive breakpoints inside slides
7. **Glassmorphic cards**: semi-transparent white borders and fills over the dark backdrop, never opaque boxes
8. **The flow line**: a single SVG stroke that evolves across the whole deck — chaotic during the problem, calm during the solution — tying every slide into one visual thread

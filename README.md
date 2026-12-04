# SellerFlow — launch presentation

A 12-slide, ~8 minute interactive product story for the ft_transcendence project.
Self-contained: nothing outside this folder is imported or modified.

## Run

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4173. For the room: `npm run build` then `npm run preview`.
Fonts, logos and screenshots are bundled, so the slides work offline.

## Controls

| Key | Action |
| --- | --- |
| → / Space / PageDown / Enter | Next step or slide |
| ← / Backspace / PageUp | Back |
| Home / End | First / last slide |
| F | Fullscreen |
| P | Presenter window (notes, timer, next-step preview), synced with the audience window |
| N | Notes on the same screen |
| M | Reduce motion (also follows the system setting) |
| R | Restart |
| ? | Help |

Presenter setup: press P, drag the audience window to the projector, press F in it.
Both windows must be the same browser. A presentation clicker works as-is.

Demos on slides 5 and 7 are clickable (drag the before/after line, tap products,
sell stock, drag the cash count, flip permissions). They are scripted replicas
inside the deck and never touch the app.

## PowerPoint and Google Slides

| File | Use it in | Fonts | Transitions |
| --- | --- | --- | --- |
| `exports/SellerFlow-PowerPoint.pptx` | Microsoft PowerPoint | Arial | Morph and others |
| `exports/SellerFlow-GoogleSlides.pptx` | Google Slides: upload to Google Drive, then open with Google Slides | Inter, Caveat | Fade |

Both have one slide per click of the web version, with editable text and speaker notes.
The product demos and the before/after comparison are still pictures there.

Rebuild both (needs Google Chrome):

```bash
npm run export:slides
```

The speaker notes are read from `src/deck.ts`. The words on the exported slides are in
`scripts/export/build.mjs`, so change them there as well as in `src/slides/`.

## Live demo (slide 11)

The button opens `http://localhost:3000`. Start the app from the repository root with `make up`.
For a deployed URL:

```bash
VITE_DEMO_URL=https://your-app.example npm run build
```

Before presenting, sign in to the app, seed some products and check the demo path:
open a session → ring up a sale → refund it → close the day.

## Editing

- Speaker script, timings, transitions, backgrounds: `src/deck.ts`
- Tagline and demo URL: `src/config.ts`. The name SellerFlow also appears in slide text,
  speaker notes and the logo images, so renaming means editing those too.
- One file per slide: `src/slides/`
- Screenshots: `npm i --no-save playwright-core && node scripts/capture.mjs public/shots`
  (needs the app running and Google Chrome). All API calls are intercepted and answered with
  made-up sample data. Two shots are trimmed: the dashboard's top stat row is removed, and the
  landing page's sentence about the AI explaining profit is cut because the code does not do that yet.

## Honesty notes

Salma, the shop, the figures and the closing-time scenario are illustrative. The AI
conversation on slide 7 is a scripted example. Slide 12's "Where we're going" is roadmap,
not shipped. Technology marks come from the `simple-icons` package.

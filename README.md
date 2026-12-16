# SellerFlow — launch presentation

An 18-slide, ~13½ minute product launch for SellerFlow (the ft_transcendence project),
presented by the five people who built it. Self-contained: nothing outside this folder is
imported or modified.

## Story and speakers

| # | Slide | Speaker | Idea |
| --- | --- | --- | --- |
| 1–3 | Opening, problem, what is missing | Yahya, Product Owner | A shop's evening: the drawer and the notebook disagree |
| 4 | Introducing SellerFlow | Yahya | The logo lands (the app's own logo A) |
| 5 | The solution | Yahya | Before and after, three moments of a shop day |
| 6 | What SellerFlow does | Oussama, Project Manager | The rhythm of a shop: morning, all day, weekly, monthly |
| 7 | The team | Oussama | Five builders, what each built, how the team shipped |
| 8 | How it works | Soufiane, Tech Lead | Architecture, first as parts, then as benefits |
| 9 | Proven tools | Soufiane | Each technology and why it matters to a shop |
| 10 | The landing page | Oussama | A dedicated look at the product’s front door |
| 11 | A day with SellerFlow | Oussama | The main user journey (Salma, an example owner) |
| 12 | Inside the product | Oussama | Current dashboard, caisse, inventory and purchases screens; sample data |
| 13 | Built to be trusted | Soufiane | One transaction, retry-safe checkout, security layers |
| 14 | Features, by their builders | Naoufal ×3, Oussama, Yahya, Soufiane, Ayoub | Seven interactive feature demos |
| 15 | Employees | Ayoub | Invite by email (try it live), the 48-hour link, the new member joins |
| 16 | Live demo | Naoufal | The real app |
| 17 | What you get back | Yahya | Value per role, and the 155 dirhams resolved |
| 18 | The vision | Yahya | Belief, roadmap, call to action, thank you |

Speaker notes include the handover sentence at the end of each part. The presenter window (P)
shows who is speaking and warns one click before a handover.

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

Demos on slides 5, 14 and 15 are clickable (drag the before/after line, tap products,
sell stock, drag the cash count, mark a purchase paid, flip permissions). They are scripted replicas
inside the deck and never touch the app.

## PowerPoint and Google Slides

**Out of date:** the files in `exports/` are the earlier 12-slide version. They have not been
regenerated for the 18-slide story.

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

## Live demo (slide 16)

The button opens `https://localhost:8443`, where `make up` serves the app (through the HTTPS
gateway; port 3000 is not exposed). The certificate is self-signed: open the address once in the
presenting browser and accept it, or the slide's status dot cannot confirm the app is up.
For a deployed URL:

```bash
VITE_DEMO_URL=https://your-app.example npm run build
```

Before presenting, sign in to the app, seed some products and check the demo path:
open a session → ring up a sale → refund it → close the day.

## Editing

- Speaker script, timings, speakers, transitions, backgrounds: `src/deck.ts`
- Team names, roles and what each person built: `src/team.ts`
- Logo: `public/assets/sellerflow-icon.png` and `sellerflow-wordmark.png`, cut from the app's
  `frontend/public/SellerFlow_A_bag_icon.png` and `SellerFlow_logo_A_dark.png`
- Tagline and demo URL: `src/config.ts`. The name SellerFlow also appears in slide text,
  speaker notes and the logo images, so renaming means editing those too.
- One file per slide: `src/slides/`
- Screenshots: `npm i --no-save playwright-core && node scripts/capture.mjs public/shots`
  (needs the app running and Google Chrome). All API calls are intercepted and answered with
  made-up sample data. Two shots are trimmed: the dashboard's top stat row is removed, and the
  landing page's sentence about the AI explaining profit is cut because the code does not do that yet.
  The screenshots date from 3 December and still show the old logo in the app's header. The script's
  sample data no longer matches the current API (the dashboard crashes on it), so it needs updating
  before the screenshots can be retaken.

## Honesty notes

Salma, the shop, the figures and the closing-time scenario are illustrative; slide 17 replays the
same evening with the app's real rule (a cash refund lowers the session's expected cash). The AI
conversation on slide 14 is a scripted example. The Employees slide (15) replays the real
invite flow (email and role, an “invitation for workspace” email whose link is valid 48 hours,
name and password on acceptance, the activity line the backend writes); names are sample data. The journal on slide 14 uses the real account codes
and VAT split from `accounting-trades.service.ts`; the purchase uses the real average-cost formula.
The permission switches are an example setup. Slide 18's roadmap (assistant reading shop data,
split payments, Arabic) is not built. Technology marks come from the `simple-icons` package.

## Team evidence

Titles are the README's Team table: Yahya Product Owner, Oussama Project Manager (the README says
Project, not Product, Manager), Soufiane Tech Lead, Naoufal and Ayoub Developer. What each person
"built" is their README contribution list, checked against git on `origin/main`: accounting
(`backend/src/expenses`) Yahya; purchases Oussama; AI and dashboard Soufiane; caisse and inventory
Naoufal (login boughatat); users and permissions Ayoub. Team facts on slide 7: first commit
23 Sep 2026, last merge 12 Dec 2026 (11 weeks); 83 pull requests, 73 merged; every member merged
pull requests into `main`. Commit counts are deliberately not shown.

The product tour (slide 12) screenshots are refreshed from `/Users/Apple/ft_transcendence` with `node scripts/capture-tour.mjs public/shots/tour` while its frontend runs on port 3000. API responses are mocked with sample data.

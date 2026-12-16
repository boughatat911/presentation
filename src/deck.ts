import type { ComponentType } from 'react';
import type { SlideProps } from './engine/context';
import type { Member } from './team';
import S01 from './slides/S01Opening';
import S02 from './slides/S02Problem';
import S03 from './slides/S03Missing';
import S04 from './slides/S04Reveal';
import S05 from './slides/S05BeforeAfter';
import S07 from './slides/S07Product';
import S08, { Landing } from './slides/S08Experience';
import S09 from './slides/S09Journey';
import S10 from './slides/S10Team';
import S11 from './slides/S11Architecture';
import S12 from './slides/S12Stack';
import S13 from './slides/S13Trust';
import S14 from './slides/S14Features';
import S15 from './slides/S15Employees';
import S16 from './slides/S16Demo';
import S17 from './slides/S17Value';
import S18 from './slides/S18Closing';

export type Transition = 'fade' | 'iris' | 'wipe' | 'zoom' | 'rise' | 'slide';
export type Slide = {
  title: string;
  Component: ComponentType<SlideProps>;
  enter: Transition;
  /** background: base colour + two lights */
  bg: [string, string, string];
  /** target speaking time in seconds */
  seconds: number;
  /** one spoken paragraph per step; each click moves to the next */
  notes: string[];
  /** who speaks; one id for the slide, or one per step (feature owners) */
  speaker?: Member['id'] | Member['id'][];
};

/** The Product Owner opens the story: slides without a speaker are theirs. */
export const OPENING_SPEAKER: Member['id'] = 'yahya';
export const speakerAt = (slide: number, step: number): Member['id'] => {
  const s = SLIDES[slide].speaker ?? OPENING_SPEAKER;
  return Array.isArray(s) ? s[Math.min(step, s.length - 1)] : s;
};

export const SLIDES: Slide[] = [
  { title: 'The opening', Component: S01, enter: 'fade', seconds: 25, bg: ['#06070c', 'rgba(245,158,43,.12)', 'rgba(80,72,228,.10)'], notes: [
    'It’s nearly ten at night. The last customer has gone, the shutter is half down. If you run a shop, you know what comes next.',
    'You count the drawer. The notebook says eighteen hundred and forty-five dirhams. The drawer says something else. So you count it again.',
    'Where did a hundred and fifty-five dirhams go? [pause] Tonight, nobody in this shop can answer that.',
  ] },
  { title: 'The problem', Component: S02, enter: 'zoom', seconds: 40, bg: ['#0b0a10', 'rgba(255,93,108,.16)', 'rgba(245,158,43,.10)'], notes: [
    'And it isn’t carelessness. It’s that the business is scattered: a notebook, a group chat, a spreadsheet, a pile of receipts, a note stuck to the wall.',
    'The notebook. It’s the first thing we all reach for. But when three customers arrive at once, a line gets skipped, a number gets guessed.',
    'The chat. “Is it still in stock?” “I think so.” You learn the truth when the customer is already standing there, waiting.',
    'And the spreadsheet, version three, copy. Somebody typed over a formula. By the end of the month, profit is not a number. It’s a feeling.',
  ] },
  { title: 'What is missing', Component: S03, enter: 'slide', seconds: 25, bg: ['#0a0c16', 'rgba(80,72,228,.16)', 'rgba(255,93,108,.08)'], notes: [
    'An owner only wants to answer four simple questions. What did I sell today? Is my drawer right? What am I running out of? Am I actually making money? With scattered tools, every answer starts with “let me check”.',
    'The answer isn’t another notebook, or a smarter spreadsheet. It’s one place where everything agrees with everything else.',
  ] },
  // ── Act I · Product Owner: problem (slides 1–3), solution, vision ──
  { title: 'Introducing SellerFlow', Component: S04, enter: 'fade', seconds: 15, speaker: 'yahya', bg: ['#080916', 'rgba(118,62,235,.34)', 'rgba(245,158,43,.12)'], notes: [
    '[Let the animation land. Say nothing until the name appears.] This is SellerFlow. Every dirham accounted for. One place to run the whole shop: the counter, the shelf, the suppliers and the books.',
  ] },
  { title: 'The solution', Component: S05, enter: 'wipe', seconds: 35, speaker: 'yahya', bg: ['#0c0e1b', 'rgba(80,72,228,.22)', 'rgba(118,62,235,.14)'], notes: [
    'So what changes? Closing the day used to mean counting twice and giving up. With SellerFlow, the session already knows what should be in the drawer. You enter what you counted, and the difference is right there.',
    'Running low used to be something your customer discovered. Now every product has a minimum level, and the ones below it are flagged before the shelf is empty.',
    'And “who sold what?” stops being an awkward conversation. Every sale and every refund sits in one history, with the name of the person who made it. [Handover] Oussama, our Project Manager, will show you what that looks like in practice.',
  ] },
  // ── Act II · Project Manager: the product and the team ──
  { title: 'What SellerFlow does', Component: S07, enter: 'slide', seconds: 40, speaker: 'oussama', bg: ['#0b0d1a', 'rgba(80,72,228,.26)', 'rgba(245,158,43,.10)'], notes: [
    'Thank you, Yahya. SellerFlow follows the rhythm of a shop. In the morning you open the caisse with your float. All day you sell, take cash or card, refund when needed, and the stock updates itself. Every week you order from suppliers and see what is still to be paid. And every month the books are already there: expenses, VAT and the financial statements.',
    'Around that rhythm: a team where each role sees only what it should, a dashboard that shows the day at a glance, an AI assistant, and an interface in English, French and Spanish.',
  ] },
  { title: 'The team', Component: S10, enter: 'zoom', seconds: 45, speaker: 'oussama', bg: ['#090b17', 'rgba(118,62,235,.22)', 'rgba(20,184,166,.10)'], notes: [
    'Five people built SellerFlow. Yahya, our Product Owner, owns the vision, and built the accounting engine and the security layer. I coordinate the project, and built purchases and suppliers, settings, help, the three languages, health checks and backups. Soufiane, our Tech Lead, makes the technical decisions, and built the AI assistant and the dashboard. Naoufal built the heart of the counter: the caisse, sales and refunds, and the inventory. Ayoub built how people get in: sign-in, invitations, employees and permissions.',
    'We built it in eleven weeks. Everyone worked on their own branch, and everything reached the product through pull requests: eighty-three opened, seventy-three merged, by all five of us. [Handover] Soufiane, our Tech Lead, will show you what holds it together.',
  ] },
  // ── Act III · Tech Lead: technology and architecture ──
  { title: 'How it works', Component: S11, enter: 'fade', seconds: 40, speaker: 'soufiane', bg: ['#090c18', 'rgba(80,72,228,.20)', 'rgba(20,184,166,.10)'], notes: [
    'Thanks, Oussama. Here is SellerFlow from above. Your browser talks to one secure gateway, over HTTPS. Behind it: the web app you see, built with Next.js, and the server that applies the business rules, built with NestJS. Every record lives in PostgreSQL, and secrets live in Vault. A few trusted services plug in: Groq for the AI, Google sign-in, email for invitations and resets, and image storage for profile pictures. The whole stack starts with one command.',
    'Now the same picture, in what it does for you. The gateway filters attacks before they reach the app. The server checks your role on every request. The database saves a sale whole, or not at all. And a backup is taken every night.',
  ] },
  { title: 'Proven tools', Component: S12, enter: 'zoom', seconds: 35, speaker: 'soufiane', bg: ['#0a0b18', 'rgba(118,62,235,.22)', 'rgba(80,72,228,.14)'], notes: [
    'We chose well-known, proven tools, each for a practical reason. Next.js and React for quick, clear screens on any device. NestJS and TypeScript so every area of the shop is its own guarded module. PostgreSQL for transactions you can trust with money. Docker so it runs the same everywhere. Vault and a firewall with the OWASP rules to keep secrets and attackers out. And Groq for fast, streamed AI answers. [Handover] Oussama, take us inside the product.',
  ] },

  // ── Product walkthrough · Project Manager ──
  { title: 'The landing page', Component: Landing, enter: 'rise', seconds: 15, speaker: 'oussama', bg: ['#0b0d1c', 'rgba(80,72,228,.30)', 'rgba(118,62,235,.18)'], notes: [
    'Let’s walk in. This is the SellerFlow landing page: the front door to the product, where a shop owner discovers SellerFlow and starts their journey.',
  ] },
  { title: 'A day with SellerFlow', Component: S09, enter: 'slide', seconds: 45, speaker: 'oussama', bg: ['#0a0d19', 'rgba(245,158,43,.14)', 'rgba(80,72,228,.22)'], notes: [
    'Here is the main journey. Picture Salma, our example: a small cosmetics shop, and no patience for complicated software. She signs up.',
    'She names her business, and gets her own private workspace.',
    'She doesn’t type her catalog again. She imports it from a CSV or JSON file, and sees a preview before anything is saved.',
    'She invites her team by email: a cashier, a manager, an accountant, each with their own account and role.',
    'In the morning she opens the drawer with five hundred dirhams, and starts selling.',
    'And in the evening, the numbers agree. She turns off the lights and goes home on time.',
  ] },
  { title: 'Inside the product', Component: S08, enter: 'rise', seconds: 40, speaker: 'oussama', bg: ['#0b0d1c', 'rgba(80,72,228,.30)', 'rgba(118,62,235,.18)'], notes: [
    'The owner’s day at a glance: revenue and profit trends, expenses, best-selling products and low-stock alerts. Switch the chart between area, line and bars, or export the trend data as CSV. These screens use sample data.',
    'This is the caisse. Open a session with the starting cash, add products to the sale, then take payment. If confirmation is interrupted, the screen offers payment recovery. At closing, compare the expected cash with what you counted and see the difference.',
    'The back room: product counts, stock value, low stock and out-of-stock items. Import or export the catalog as CSV or JSON, update selected products in bulk, and inspect stock movements.',
    'And purchases: create purchase records, filter by supplier, see paid and pending amounts, compare purchases with sales, and review your top suppliers. [Handover] Soufiane will explain how we keep those operations dependable.',
  ] },

  { title: 'Built to be trusted', Component: S13, enter: 'iris', seconds: 45, speaker: 'soufiane', bg: ['#0b0b1d', 'rgba(118,62,235,.28)', 'rgba(245,158,43,.10)'], notes: [
    'Three things make it dependable. One: everything agrees. A sale updates stock, cash and history in one database transaction: if any part fails, nothing is saved. And two cashiers can never sell the same last unit, because the product is locked while it is sold.',
    'Two: real shops have bad connections. Every checkout carries a unique request number. If the reply gets lost and you press again, SellerFlow recognises it and records the sale once. Not twice.',
    'Three: it is locked by default. HTTPS and a firewall at the door. Sign-in attempts limited. Passwords hashed. Permissions checked on the server, not just hidden on screen. Secrets in Vault. And a database backup every night, kept for seven days. [Handover] Now the people who built each feature will show it to you, starting with Naoufal at the counter.',
  ] },

  // ── Act IV · Feature owners: the product showcase ──
  { title: 'Features, by their builders', Component: S14, enter: 'zoom', seconds: 130, speaker: ['naoufal', 'naoufal', 'naoufal', 'oussama', 'yahya', 'soufiane', 'ayoub'], bg: ['#0d0f20', 'rgba(118,62,235,.24)', 'rgba(63,217,52,.07)'], notes: [
    'Thanks, Soufiane. First: ring it up. Tap the products, add a discount, choose cash or the card terminal, and the change is worked out for you. [Tap a product yourself.]',
    'Stock keeps itself. Every sale takes units off the shelf. Cross the minimum and it is flagged. A full refund puts the units back. [Press “Sell one”.]',
    'Close with proof. Open the session with your float, close it with what you counted, and the difference is right there. [Drag the slider until it matches.] Oussama, the suppliers.',
    'Restocking. Record what you bought, from whom and at what cost. The units go straight into stock, the average cost is updated, and the order stays pending until you mark it paid. [Press “Mark as paid”.] Yahya, the books.',
    'Books that write themselves. Every sale becomes balanced entries in the Moroccan chart of accounts: customers, sales and VAT. From there you get the journal, the VAT position, the income statement and the balance sheet, from data the shop already enters. It supports your accountant; it does not replace official filing. Soufiane, the AI assistant.',
    'And when you have a question, ask. The assistant answers as it types, keeps your conversations, and you can show it a photo of a shelf or a product to get observations and tags. Today it answers from what you tell it; reading your own shop data is on our roadmap. Ayoub, the team.',
    'Bring your team. Give each role exactly the access it needs: view, create, edit or delete, section by section. The server enforces it, not just the screen, and every sale carries a name. [Flip a switch.] And getting someone in takes seconds. Let me show you.',
  ] },
  { title: 'Employees', Component: S15, enter: 'slide', seconds: 50, speaker: 'ayoub', bg: ['#0a0c1a', 'rgba(80,72,228,.28)', 'rgba(236,72,153,.10)'], notes: [
    'Adding someone to your shop: open Employees, press Invite, type their email and pick a role: manager, cashier or accountant. Send. That is it. [Type an email yourself and pick a role, or let it play.]',
    'SellerFlow emails them an invitation. The link is valid for forty-eight hours. They choose their own name and password, so nobody shares a login, and nobody knows anyone else’s password.',
    'And they are in: in the team list, with their role, and you can see who is online. The activity feed records that they joined, and from now on everything they do carries their name. [Handover] Naoufal, show them the real thing.',
  ] },
  { title: 'Live demo', Component: S16, enter: 'zoom', seconds: 75, speaker: 'naoufal', bg: ['#080a16', 'rgba(80,72,228,.30)', 'rgba(118,62,235,.20)'], notes: [
    'Enough talking. Let me show you. [Launch. Open a caisse session, ring up two products, take cash, open Sales, refund the order, then close the session with the counted amount.] [Back to the slides:] Yahya.',
  ] },

  // ── Act V · Product Owner: customer value and closing ──
  { title: 'What you get back', Component: S17, enter: 'slide', seconds: 40, speaker: 'yahya', bg: ['#0a0b17', 'rgba(245,158,43,.14)', 'rgba(80,72,228,.22)'], notes: [
    'So what do you actually get back? The owner knows the numbers tonight, not next month. The cashier gets a fast counter and the right change. The manager sees low stock early, and knows which suppliers are still waiting. And the accountant gets a journal, VAT and statements from data the shop already enters.',
    'Remember the hundred and fifty-five dirhams? Here is the same evening with SellerFlow. Anas gave a cash refund at 18:12. It was recorded, so the drawer was expected to hold one thousand six hundred and ninety, not eighteen hundred and forty-five. Count once: it matches. “Where did it go?” now has an answer, with a time and a name.',
  ] },
  { title: 'The vision', Component: S18, enter: 'fade', seconds: 35, speaker: 'yahya', bg: ['#06070e', 'rgba(245,158,43,.14)', 'rgba(118,62,235,.20)'], notes: [
    'We believe every small shop deserves to know its own numbers. Not at the end of the quarter. Tonight.',
    'Today SellerFlow keeps the record, and the books. Next, we want the assistant to answer from your own numbers, the counter to take split payments, and the interface to speak Arabic.',
    'So that at closing time, there is no mystery left. Open a session tomorrow morning, and close it with proof. SellerFlow. Every dirham accounted for. Thank you. [Invite the team forward for questions.]',
  ] },
];

import type { ComponentType } from 'react';
import type { SlideProps } from './engine/context';
import S01 from './slides/S01Opening';
import S02 from './slides/S02Problem';
import S03 from './slides/S03Missing';
import S04 from './slides/S04Reveal';
import S05 from './slides/S05BeforeAfter';
import S06 from './slides/S06Experience';
import S07 from './slides/S07Features';
import S08 from './slides/S08Journey';
import S09 from './slides/S09Different';
import S10 from './slides/S10Tech';
import S11 from './slides/S11Demo';
import S12 from './slides/S12Vision';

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
  { title: 'Introducing SellerFlow', Component: S04, enter: 'fade', seconds: 15, bg: ['#080916', 'rgba(118,62,235,.34)', 'rgba(245,158,43,.12)'], notes: [
    '[Let the animation land. Say nothing until the name appears.] This is SellerFlow. Every dirham accounted for. One dashboard to run your whole shop.',
  ] },
  { title: 'Before and after', Component: S05, enter: 'wipe', seconds: 35, bg: ['#0c0e1b', 'rgba(80,72,228,.22)', 'rgba(118,62,235,.14)'], notes: [
    'Here is what changes. Closing the day used to mean counting twice and giving up. Now you enter what you counted, and SellerFlow shows you the difference.',
    'Running low used to be something your customer discovered. Now the products below their minimum are listed for you, early.',
    'And “who sold what?” stops being an awkward conversation. Every sale and every refund sits in one history, with a name beside it.',
  ] },
  { title: 'Experience the product', Component: S06, enter: 'rise', seconds: 40, bg: ['#0b0d1c', 'rgba(80,72,228,.30)', 'rgba(118,62,235,.18)'], notes: [
    'Let’s walk in. This is not a mock-up. This is the product.',
    'Your day at a glance: revenue over time, your best sellers, and what needs attention. The figures on screen are sample data.',
    'This is the counter, the caisse. Tap a product, and the sale builds itself on the right, in dirhams, ready to be paid.',
    'The back room. How many products, what your stock is worth at purchase price, what’s low, what’s gone.',
    'And your suppliers: what you ordered, what you’ve paid, and what is still pending.',
  ] },
  { title: 'Core features', Component: S07, enter: 'zoom', seconds: 80, bg: ['#0d0f20', 'rgba(118,62,235,.24)', 'rgba(63,217,52,.07)'], notes: [
    'Five things you can do on day one. First, ring it up. Products, discount, cash or card terminal, and the change worked out for you. [Tap a product yourself.]',
    'Stock keeps itself. Every sale takes units off the shelf. Cross your minimum and it’s flagged. Take a refund, and the units come back. [Press “Sell one”.]',
    'Close with proof. Open the session with your float, close it with what you counted, and the difference is right there. [Drag the slider until it matches.]',
    'Bring your team in. Invite people by email, give each one a role, and set what that role is meant to view, create or edit. And every sale carries the name of whoever made it.',
    'And when you have a question, ask. The assistant chats about your business questions, and you can even show it a photo, of a shelf or a product, and get observations back.',
  ] },
  { title: 'The user journey', Component: S08, enter: 'slide', seconds: 45, bg: ['#0a0d19', 'rgba(245,158,43,.14)', 'rgba(80,72,228,.22)'], notes: [
    'Picture Salma. She’s our example: a small cosmetics shop, and no patience for complicated software. She signs up.',
    'She names her business, and gets her own private workspace.',
    'She doesn’t type her catalog again. She imports it from a file, and sees a preview before anything is saved.',
    'She invites her team. A cashier, a manager, an accountant. Each with their own account.',
    'In the morning she opens the drawer with five hundred dirhams, and starts selling.',
    'And in the evening, the numbers agree. She turns off the lights and goes home on time.',
  ] },
  { title: 'What makes it different', Component: S09, enter: 'iris', seconds: 40, bg: ['#0b0b1d', 'rgba(118,62,235,.28)', 'rgba(245,158,43,.10)'], notes: [
    'Three reasons to remember us. One: everything agrees. A single sale updates your stock, your drawer and your history in one move. You never copy a number from one place to another.',
    'Two: real shops have bad connections. If the reply to a payment gets lost, you retry, and SellerFlow records that sale once. Not twice.',
    'Three: it’s made for your counter. Dirhams. Cash and card terminal. Supplier payments still pending. Cosmetics, clothing, electronics, mini-markets, Instagram sellers.',
  ] },
  { title: 'Behind the experience', Component: S10, enter: 'fade', seconds: 20, bg: ['#090c18', 'rgba(80,72,228,.18)', 'rgba(20,184,166,.10)'], notes: [
    'Under the hood: Next.js and React in front, NestJS and PostgreSQL behind, AI models served by Groq, all packaged with Docker. Serious tools, so the counter can stay simple.',
  ] },
  { title: 'Live demo', Component: S11, enter: 'zoom', seconds: 75, bg: ['#080a16', 'rgba(80,72,228,.30)', 'rgba(118,62,235,.20)'], notes: [
    'Enough talking. Let me show you. [Launch. Open a caisse session, ring up two products, take cash, open Sales, refund the order, then close the session with the counted amount.]',
  ] },
  { title: 'The vision', Component: S12, enter: 'fade', seconds: 30, bg: ['#06070e', 'rgba(245,158,43,.14)', 'rgba(118,62,235,.20)'], notes: [
    'We believe every small shop deserves to know its own numbers. Not at the end of the quarter. Tonight.',
    'Today SellerFlow keeps the record. Where we’re going: accounting views fed by your live sales, and an assistant that answers from your own data.',
    'So that at closing time, there is no mystery left. SellerFlow. Every dirham accounted for. Thank you.',
  ] },
];

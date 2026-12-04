// Builds the PowerPoint and Google Slides editions of the launch deck: one slide per click of
// the web version, with editable text, speaker notes and slide transitions.
//   npm run export:slides      (builds the web deck, captures artwork, then runs this file)
import pptxgen from 'pptxgenjs';
import JSZip from 'jszip';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const art = path.join(root, 'exports/art');
const boxes = JSON.parse(fs.readFileSync(path.join(art, 'boxes.json')));
const pic = (f) => path.join(art, f);
const asset = (f) => path.join(root, 'public/assets', f);
const DEMO_URL = 'http://localhost:3000';

// speaker notes come straight from the web deck, so there is only one script to maintain
const source = fs.readFileSync(path.join(root, 'src/deck.ts'), 'utf8');
const DECK = new Function(source.slice(source.indexOf('export const SLIDES')).replace('export const SLIDES: Slide[] =', 'return').replace(/Component: S\d\d, /g, ''))();
// stage directions that only make sense with the clickable web version
const NOTE_EDITS = [
  ['[Let the animation land. Say nothing until the name appears.]', '[Pause. Let the name land before you speak.]'],
  [' [Tap a product yourself.]', ''], [' [Press “Sell one”.]', ''], [' [Drag the slider until it matches.]', ''],
  ['[Launch. Open', '[Click “Launch SellerFlow”. Open'],
];
for (const [from, to] of NOTE_EDITS) {
  const hit = DECK.flatMap((c) => c.notes.map((_, i) => [c, i])).filter(([c, i]) => c.notes[i].includes(from));
  if (hit.length !== 1) throw new Error(`note edit did not match exactly once: ${from}`);
  hit[0][0].notes[hit[0][1]] = hit[0][0].notes[hit[0][1]].replace(from, to);
}

const HEX = { ink: '0B0E1A', night: '131725', panel: '181E34', brand: '5048E4', violet: '763EEB', lilac: 'A998FA', arrow: 'F59E2B', money: '3FD934', alert: 'FF5D6C', mist: 'BEC8D5', white: 'FFFFFF', paper: 'F4ECD8' };
const FLOW = '8B7CF7', GOLD = 'FFB347', DIM = '6C7084', RULE = '2A2D3C';

const EDITIONS = [
  { file: 'SellerFlow-PowerPoint.pptx', font: 'Arial', hand: null, morph: true, tracking: true },
  { file: 'SellerFlow-GoogleSlides.pptx', font: 'Inter', hand: 'Caveat', morph: false, tracking: false },
];

const I = (px) => +(px / 144).toFixed(4);   // 1920 × 1080 design pixels on a 13.33" × 7.5" slide
const PT = (px) => +(px / 2).toFixed(1);
const pad = (n) => String(n).padStart(2, '0');

async function build(ed) {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE';
  pres.title = 'SellerFlow: every dirham accounted for';
  pres.author = 'SellerFlow';
  pres.company = 'SellerFlow';
  pres.theme = { headFontFace: ed.font, bodyFontFace: ed.font };
  const THEME = { name: 'SellerFlow', colors: { dk1: HEX.ink, lt1: HEX.white, dk2: HEX.night, lt2: HEX.mist, accent1: HEX.brand, accent2: HEX.violet, accent3: HEX.lilac, accent4: HEX.arrow, accent5: HEX.money, accent6: HEX.alert, hlink: HEX.white, folHlink: HEX.white } };
  const C = pres.SchemeColor;
  const K = { white: C.background1, ink: C.text1, night: C.text2, mist: C.background2, brand: C.accent1, violet: C.accent2, lilac: C.accent3, arrow: C.accent4, money: C.accent5, alert: C.accent6 };
  const S = pres.ShapeType;
  const texts = [];                      // everything typeset, for the overflow check
  const moves = [];                      // transition of each slide
  const layouts = new Map();
  let count = 0, s;

  const plain = (c) => (typeof c === 'string' ? c : c.map((r) => r.text + (r.options?.breakLine ? '\n' : '')).join(''));
  const note = (content, w, h, o) => texts.push({ slide: count, text: plain(content), w, h, size: o.size, bold: !!o.bold, italic: !!o.italic, font: o.font ?? ed.font, leading: o.leading ?? 1, track: ed.tracking ? o.track ?? 0 : 0 });

  function text(content, x, y, w, h, o = {}) {
    o = { size: 34, color: K.white, ...o };
    note(content, w, h, o);
    s.addText(content, {
      x: I(x), y: I(y), w: I(w), h: I(h), margin: 0, isTextBox: true, fontSize: PT(o.size), color: o.color, bold: !!o.bold, italic: !!o.italic,
      align: o.align ?? 'left', valign: o.valign ?? 'top',
      ...(o.track && ed.tracking ? { charSpacing: PT(o.size * o.track) } : {}), ...(o.leading ? { lineSpacingMultiple: o.leading } : {}),
      ...(o.name ? { objectName: o.name } : {}), ...(o.font ? { fontFace: o.font } : {}), ...(o.rotate ? { rotate: o.rotate } : {}),
    });
  }
  const eyebrow = (content, x, y, w, o = {}) => text(content, x, y, w, 34, { size: 22, bold: true, color: K.lilac, track: 0.28, ...o });
  const foot = (content) => text(content, 1060, 1010, 800, 30, { size: 20, color: DIM, align: 'right' });

  function image(file, x, y, w, h, o = {}) {
    s.addImage({ path: file, x: I(x), y: I(y), w: I(w), h: I(h), altText: o.alt ?? 'Decoration', ...(o.name ? { objectName: o.name } : {}), ...(o.rotate ? { rotate: o.rotate } : {}) });
  }
  function shape(type, x, y, w, h, o = {}) {
    s.addShape(type, {
      x: I(x), y: I(y), w: I(w), h: I(h),
      fill: o.fill ? { color: o.fill, transparency: o.see ?? 0 } : { type: 'none' },
      ...(o.line ? { line: { color: o.line, width: o.weight ?? 1 } } : {}),
      ...(o.radius ? { rectRadius: I(o.radius) } : {}), ...(o.flipH ? { flipH: true } : {}),
      ...(o.glow ? { shadow: { type: 'outer', color: o.glow, blur: 36, offset: o.drop ?? 0, angle: 90, opacity: 0.55 } } : {}),
      ...(o.name ? { objectName: o.name } : {}),
    });
  }
  /** a shape with its own centred label: one object to move or retype */
  function pill(content, x, y, w, h, o) {
    note(content, w, h, o);
    s.addText(content, {
      shape: S.roundRect, rectRadius: I(h / 2), x: I(x), y: I(y), w: I(w), h: I(h), margin: 0, align: 'center', valign: 'middle',
      fontSize: PT(o.size), bold: true, color: o.color ?? K.white, fill: o.fill ? { color: o.fill } : { type: 'none' },
      ...(o.line ? { line: { color: o.line, width: 1 } } : {}),
      ...(o.glow ? { shadow: { type: 'outer', color: o.glow, blur: 30, offset: 8, angle: 90, opacity: 0.6 } } : {}),
    });
  }
  function hotspot(x, y, w, h, hyperlink, name) {
    s.addShape(S.rect, { x: I(x), y: I(y), w: I(w), h: I(h), fill: { color: HEX.white, transparency: 100 }, hyperlink, objectName: name });
  }
  const mark = (left, top, width) => image(asset('mark.png'), left, top, width, (width * 791) / 1400, { name: '!!mark', alt: 'SellerFlow logo mark' });
  const corner = () => mark(1750, 34, 118);
  function hand(key, words, x, y, w, o) {
    const b = boxes[key];
    if (ed.hand) text(words, x, y, w, o.size * 1.4, { ...o, font: ed.hand });
    else image(pic(`${key}.png`), o.align === 'right' ? x + w - b.w : x, y, b.w, b.h, { rotate: o.rotate, alt: words });
  }

  /** New slide on a layout that carries the background and a real title placeholder. */
  function slide(chapter, step, title, t, move) {
    const deck = DECK[chapter - 1], section = `${chapter}. ${deck.title}`;
    const key = `${chapter}|${JSON.stringify(t)}`;
    if (!layouts.has(key)) {
      const name = `${deck.title} ${[...layouts.keys()].filter((k) => k.startsWith(`${chapter}|`)).length + 1}`;
      pres.defineSlideMaster({
        title: name, background: { path: pic(`bg${pad(chapter)}.jpg`) },
        objects: [{ placeholder: { options: { name: 'title', type: 'title', x: I(t.x), y: I(t.y), w: I(t.w), h: I(t.h), margin: 0, fontSize: PT(t.size), color: t.color ?? K.white, bold: t.bold ?? true, align: t.align ?? 'left', valign: t.valign ?? 'top', lineSpacingMultiple: t.leading ?? 1, ...(t.track && ed.tracking ? { charSpacing: PT(t.size * t.track) } : {}) }, text: '' } }],
      });
      layouts.set(key, name);
    }
    if (step === 0) pres.addSection({ title: section });
    s = pres.addSlide({ masterName: layouts.get(key), sectionTitle: section });
    count++;
    moves.push(move ?? 'fade');
    note(title, t.w, t.h, { ...t, bold: t.bold ?? true });
    s.addText(title, { placeholder: 'title' });
    s.addNotes(deck.notes[step]);
  }
  const lines = (...rows) => rows.map(([t, options = {}], i) => ({ text: t, options: { ...options, breakLine: i < rows.length - 1 } }));

  // ───────────── 1 · the opening
  slide(1, 0, 'The last customer just left.', { x: 0, y: 612, w: 1920, h: 76, size: 52, bold: false, color: K.mist, align: 'center' });
  text([{ text: '21' }, { text: ':', options: { color: K.arrow } }, { text: '47' }], 0, 300, 1920, 300, { size: 250, align: 'center' });
  text('Now comes the part you dread.', 0, 698, 1920, 76, { size: 52, bold: true, align: 'center' });
  foot('An illustrative closing time');

  slide(1, 1, 'THE NOTEBOOK SAYS', { x: 170, y: 250, w: 700, h: 34, size: 22, color: K.lilac, track: 0.28 });
  text('1,845', 170, 288, 760, 300, { size: 250, bold: true, track: -0.035 });
  text('MAD should be in the drawer', 170, 600, 700, 48, { color: K.mist });
  shape(S.line, 861, 194, 198, 692, { line: '44475A', flipH: true });
  eyebrow('THE DRAWER SAYS', 1050, 512, 700, { color: K.alert, align: 'right' });
  text('1,690', 990, 550, 760, 300, { size: 250, bold: true, color: K.alert, align: 'right', track: -0.035 });
  text('You counted it. Twice.', 1050, 862, 700, 48, { color: K.mist, align: 'right' });
  foot('An illustrative closing time');

  slide(1, 2, lines(['Where did'], ['155 dirhams', { color: K.alert }], ['go?']), { x: 0, y: 225, w: 1920, h: 640, size: 196, align: 'center', leading: 0.86, track: -0.035 });
  foot('An illustrative closing time');

  // ───────────── 2 · the problem: five objects on a desk, and a camera that visits three of them
  const SHOTS = [
    { x: 960, y: 540, k: 0.74, kicker: 'SOUND FAMILIAR?', title: ['Your business lives in five places.'], sub: 'And none of them talk to each other.' },
    { x: 700, y: 420, k: 1.5, kicker: 'THE NOTEBOOK', title: ['“Did I write', 'that sale', 'down?”'], sub: 'One busy hour, and the record has holes.', subW: 760 },
    { x: 1650, y: 520, k: 1.45, kicker: 'THE CHAT', title: ['“Is it still', 'in stock?”'], sub: 'You find out when the customer is already waiting.' },
    { x: 1110, y: 810, k: 1.22, kicker: 'THE SPREADSHEET', title: ['“Which version', 'is the right', 'one?”'], sub: 'By month end, profit is a guess.' },
  ];
  const DESK = [['notebook', 'A handwritten sales notebook with crossed-out and uncertain lines'], ['chat', 'A shop group chat asking whether a product is still in stock'], ['sheet', 'A spreadsheet full of errors, named stock_FINAL_v3 (copy)'], ['receipt', 'A faded supplier receipt marked unpaid'], ['sticky', 'A sticky note saying to order more gloves']];
  SHOTS.forEach((v, step) => {
    const t = step ? { x: 120, y: 380, w: 760, h: v.title.length * 96 + 20, size: 84, leading: 0.9, track: -0.03 } : { x: 0, y: 842, w: 1920, h: 108, size: 84, align: 'center', track: -0.03 };
    slide(2, step, lines(...v.title.map((x) => [x])), t, step ? 'morph' : 'zoom');
    const ox = 960 - v.x * v.k + (step === 3 ? 380 : step ? 300 : 0), oy = 540 - v.y * v.k - (step ? 120 : 150);
    DESK.forEach(([name, alt], i) => {
      const b = boxes[name], sharp = step === 0 || step === i + 1;
      const x = ox + v.k * b.x, y = oy + v.k * b.y, w = v.k * b.cw, h = v.k * b.ch;
      if (x < 1920 && x + w > 0 && y < 1080 && y + h > 0) image(pic(`${name}${sharp ? '' : '-dim'}.png`), x, y, w, h, { name: `!!${name}`, alt });
    });
    if (step) image(pic('shade-left.png'), 0, 0, 1000, 1080, { name: '!!shade-left' });
    image(pic('shade-bottom.png'), 0, 650, 1920, 430, { name: '!!shade-bottom' });
    // the title sits above the artwork
    const placeholder = s._slideObjects.shift(); s._slideObjects.push(placeholder);
    if (step) { eyebrow(v.kicker, 120, 332, 760, { color: K.alert }); text(v.sub, 120, 380 + t.h + 26, v.subW ?? 660, 100, { color: K.mist }); }
    else { eyebrow(v.kicker, 0, 798, 1920, { color: K.alert, align: 'center' }); text(v.sub, 0, 962, 1920, 48, { color: K.mist, align: 'center' }); }
  });

  // ───────────── 3 · what is missing
  slide(3, 0, 'FOUR SIMPLE QUESTIONS', { x: 130, y: 110, w: 900, h: 34, size: 22, color: K.lilac, track: 0.28 }, 'push-left');
  [['What did I sell today?', 'somewhere in the notebook'], ['Is my drawer right?', 'count it again'], ['What am I running out of?', 'go look at the shelf'], ['Am I actually making money?', 'ask me next month']].forEach(([q, a], i) => {
    const y = 210 + i * 188;
    shape(S.line, 130, y, 1660, 0, { line: RULE });
    text(q, 130, y + 48, 1250, 96, { size: 76, bold: true, track: -0.03 });
    hand(`ask${i}`, a, 1290, y + 62, 500, { size: 46, color: K.alert, align: 'right', rotate: 357 });
  });
  slide(3, 1, lines(['You need one place'], ['where everything agrees.', { color: GOLD }]), { x: 0, y: 490, w: 1920, h: 300, size: 118, align: 'center', leading: 0.9, track: -0.035 });
  text('You don’t need more notes.', 0, 320, 1920, 128, { size: 100, color: '8E909B', align: 'center', track: -0.035 });

  // ───────────── 4 · the reveal
  slide(4, 0, 'Every dirham accounted for.', { x: 0, y: 780, w: 1920, h: 86, size: 62, align: 'center', track: -0.03 });
  mark(575, 70, 800);
  image(asset('wordmark.png'), 510, 590, 900, (900 * 115) / 785, { name: '!!wordmark', alt: 'SellerFlow' });
  text('Run your whole shop from one dashboard.', 0, 888, 1920, 44, { size: 30, color: K.mist, align: 'center' });
  text('THE FT_TRANSCENDENCE PROJECT', 1160, 1008, 700, 30, { size: 20, color: DIM, align: 'right', track: 0.2 });

  // ───────────── 5 · before and after
  const SCENES = [
    ['CLOSING THE DAY', 'From counting twice to knowing once.', ['1845 … 1690 …', 'recount the coins', 'find the receipts', 'was Hajar’s paid?', 'give up. go home.'], 'Session closed: expected 1,845.00 MAD, counted 1,845.00 MAD, difference 0.00'],
    ['RUNNING LOW', 'From empty shelf to early warning.', ['“do we have gloves?”', 'go check the back', 'customer leaves', 'order… how many?', 'forgot to order'], 'Low stock list showing three products below their minimum'],
    ['WHO SOLD WHAT', 'From “not me” to a clear history.', ['who sold the argan?', '“not me”', 'who gave a refund?', '“I don’t remember”', 'awkward silence'], 'Sales and orders list with the seller, payment method, amount and status'],
  ];
  SCENES.forEach(([, headline, before, alt], step) => {
    slide(5, step, headline, { x: 130, y: 168, w: 1660, h: 100, size: 80, track: -0.035 }, step ? 'fade' : 'morph');
    corner();
    eyebrow(SCENES.map(([name], i) => ({ text: name + (i < 2 ? '      ' : ''), options: { color: i === step ? K.lilac : '4F4A70' } })), 130, 110, 1660);
    shape(S.roundRect, 130, 330, 780, 640, { fill: '1B1A1F', radius: 36 });
    text('Before.', 210, 378, 420, 90, { size: 70, bold: true, color: '5E5D63' });
    before.forEach((words, i) => {
      const b = boxes[`before${step}-${i}`], x = 180 + Math.min([0, 260, 80, 300, 150][i], 680 - b.w);
      hand(`before${step}-${i}`, words, x, 496 + i * 88, b.w + 30, { size: 58, color: i === 4 ? K.alert : HEX.paper, rotate: [356, 3, 2, 357, 1][i] });
    });
    image(pic('after-bg.png'), 930, 330, 860, 640);
    text('After.', 990, 362, 420, 90, { size: 70, bold: true });
    const b = boxes[`after${step}`], k = Math.min(1, 760 / b.w, 490 / b.h);
    image(pic(`after${step}.png`), 1360 - (b.w * k) / 2 - b.left * k, 458 - b.top * k, b.cw * k, b.ch * k, { alt });
    shape(S.line, 920, 330, 0, 640, { line: K.arrow, weight: 3 });
    pill('→', 882, 612, 76, 76, { size: 40, color: K.ink, fill: K.arrow });
    foot('Illustrative sample data');
  });

  // ───────────── 6 · experience the product
  const TOUR = [
    ['landing', 'sellerflow', 'Step inside.', 'One front door for the whole shop.'],
    ['dashboard', 'sellerflow/dashboard', 'Your day, at a glance.', 'Revenue rising, best sellers and low stock on one screen.'],
    ['caisse', 'sellerflow/caisse', 'The counter.', 'Tap products. The sale builds itself.'],
    ['inventory', 'sellerflow/inventory', 'The back room.', 'What you own, what it’s worth, what is running out.'],
    ['purchases', 'sellerflow/purchases', 'The suppliers.', 'See who is paid, and who is still waiting.'],
  ];
  TOUR.forEach(([shot, url, title, body], step) => {
    const x = step === 2 ? 80 : 900;
    slide(6, step, title, { x: x + 46, y: 832, w: 860, h: 76, size: 56, track: -0.03 }, step ? 'morph' : 'push-up');
    const placeholder = s._slideObjects.shift();
    shape(S.roundRect, 210, 56, 1500, 990, { fill: '10142A', line: '30345A', radius: 22, glow: HEX.brand, drop: 14, name: '!!frame' });
    ['FF5F57', 'FEBC2E', '28C840'].forEach((c, i) => shape(S.ellipse, 234 + i * 28, 75, 14, 14, { fill: c, name: `!!dot${i}` }));
    pill(url, 740, 65, 440, 34, { size: 20, color: '9296AA', fill: '1B2038' });
    image(pic(`tour-${shot}.jpg`), 210, 108, 1500, 937.5, { name: '!!screen', alt: `SellerFlow ${shot} screen with sample data` });
    corner();
    shape(S.roundRect, x, 808, 940, 212, { fill: HEX.ink, see: 5, line: '2B2F45', radius: 26, glow: '000000', drop: 14, name: '!!card' });
    s._slideObjects.push(placeholder);
    text(body, x + 46, 916, 860, 42, { size: 28, color: K.mist });
    text('Real interface · sample data', x + 46, 968, 860, 28, { size: 20, color: DIM });
  });

  // ───────────── 7 · core features
  const FEATURES = [
    [['Ring it up.'], 'Tap products, add a discount, take cash or card terminal.', 'Mental maths and forgotten lines.', 'The queue moves, and the change is right.', 'Point of sale: products on the left, the current sale totalling 170 MAD on the right'],
    [['Stock keeps', 'itself.'], 'Sell, and the shelf count drops on its own. Refund, and it comes back.', 'Counting boxes to know what you have.', 'You reorder before the shelf is empty.', 'Shelf of Rose Water Spray at 10 units, flagged as low stock'],
    [['Close with', 'proof.'], 'Count the drawer and see the difference instantly.', 'The nightly “where did it go?”', 'Every session ends with a clear answer.', 'Cash drawer: expected and counted cash both 1,845.00 MAD'],
    [['Bring your', 'team.'], 'Invite people by email, give each a role, and set that role’s permissions.', 'One shared login, and no idea who did what.', 'Every sale carries a name.', 'Permission switches for the Manager role'],
    [['Ask. Even', 'with a photo.'], 'Chat with a business assistant, or show it a picture.', 'Being stuck with a question and nobody to ask.', 'A second pair of eyes, whenever you want it.', 'Assistant conversation about a photo of a shelf'],
  ];
  FEATURES.forEach(([title, can, solves, matters, alt], step) => {
    const h = title.length * 90 + 14;
    slide(7, step, lines(...title.map((x) => [x])), { x: 120, y: 206, w: 780, h, size: 80, leading: 0.92, track: -0.035 }, step ? 'morph' : 'zoom');
    const placeholder = s._slideObjects.shift();
    text(String(step + 1), 20, 0, 560, 760, { size: 620, bold: true, italic: true, color: '1C1D38', name: '!!number' });
    s._slideObjects.push(placeholder);
    [['YOU CAN', can, K.lilac], ['IT SOLVES', solves, K.alert], ['WHY IT MATTERS', matters, K.money]].forEach(([label, value, color], i) => {
      const y = 206 + h + 30 + i * 150;
      text(label, 120, y, 760, 28, { size: 20, bold: true, color, track: 0.25 });
      text(value, 120, y + 38, 740, 92, { size: 32, color: 'E6E7EC' });
    });
    const b = boxes[`feature${step}`];
    image(pic(`feature${step}.png`), b.x, b.y, b.cw, b.ch, { name: '!!demo', alt });
    corner();
    foot(step === 4 ? 'Illustrative conversation' : 'Product replica · sample data');
  });

  // ───────────── 8 · the user journey
  const Y = [630, 600, 650, 610, 640, 590];
  const STOPS = [
    ['Sign up', 'Salma has a shop and ten spare minutes.', 'The SellerFlow sign-up screen'],
    ['Name the business', 'Her shop gets its own private workspace.', 'Form creating the business Salma’s Argan House in Marrakech'],
    ['Bring the catalog', 'She imports a CSV or JSON file, and checks it first.', 'Preview of products imported from a file'],
    ['Invite the team', 'Her team joins by email invitation, each with a role.', 'Three invitations with the roles cashier, manager and accountant'],
    ['Open the drawer', 'Count the float. Start selling.', 'Opening the caisse with 500.00 MAD'],
    ['Go home on time', 'The numbers agree. So she can leave.', 'Day closed with a difference of 0.00 MAD'],
  ];
  STOPS.forEach(([title, sub], step) => {
    slide(8, step, title, { x: 120, y: 128, w: 1500, h: 98, size: 80, track: -0.035 }, step ? 'morph' : 'push-left');
    image(pic(`path${step}.png`), 0, 0, 1920, 1080, { name: '!!journey' });
    [step - 1, step + 1, step].filter((i) => i >= 0 && i < 6).forEach((i) => {
      const on = i === step, k = on ? 1.32 : 0.74, key = `station${i}${on ? '' : '-dim'}`, b = boxes[key];
      const cx = 960 + (i - step) * 900, cy = Y[i] + 10 + (on ? 0 : 60);
      image(pic(`${key}.png`), cx - (b.left + b.w / 2) * k, cy - (b.top + b.h / 2) * k, b.cw * k, b.ch * k, { name: `!!station${i}`, alt: STOPS[i][2], rotate: on ? 0 : i < step ? 356 : 4 });
    });
    eyebrow([{ text: 'MEET SALMA ' }, { text: '· AN EXAMPLE SHOP OWNER', options: { color: DIM } }], 120, 74, 1400);
    text(sub, 120, 236, 1400, 44, { size: 30, color: K.mist });
    let x = 120;
    STOPS.forEach((_, i) => { const w = i <= step ? 64 : 32; shape(S.roundRect, x, 1034, w, 7, { fill: i <= step ? K.arrow : RULE, radius: 3, name: `!!dash${i}` }); x += w + 12; });
    corner();
    foot('Illustrative sample data');
  });

  // ───────────── 9 · what makes it different
  const claim = (step, title, sub) => {
    slide(9, step, title, { x: 0, y: 138, w: 1920, h: 100, size: 80, align: 'center', track: -0.035 }, step ? 'fade' : 'circle');
    eyebrow(`WHY YOU’LL REMEMBER IT · ${step + 1} OF 3`, 0, 90, 1920, { align: 'center' });
    text(sub, 0, 254, 1920, 44, { size: 30, color: K.mist, align: 'center' });
    corner();
  };
  claim(0, 'Everything agrees.', 'One sale moves your stock, your drawer and your history together.');
  image(pic('onesale-lines.png'), 0, 0, 1920, 1080, { alt: 'Lines connecting one sale to stock, drawer, history and dashboard' });
  shape(S.ellipse, 825, 500, 270, 270, { fill: '6247E8', glow: HEX.violet });
  image(pic('icon-ShoppingBag.png'), 927, 556, 66, 66, { alt: 'Shopping bag' });
  text('One sale', 825, 640, 270, 48, { size: 34, bold: true, align: 'center' });
  [['Stock goes down', 'Boxes', 330, 380], ['Drawer goes up', 'Banknote', 1590, 380], ['History remembers', 'History', 330, 890], ['Dashboard updates', 'ChartColumn', 1590, 890]].forEach(([label, icon, x, y]) => {
    shape(S.ellipse, x - 52, y - 52, 104, 104, { fill: K.night, line: '5D5594' });
    image(pic(`icon-${icon}.png`), x - 23, y - 23, 46, 46, { alt: label });
    text(label, x - 220, y + 68, 440, 44, { size: 30, bold: true, align: 'center' });
  });
  claim(1, 'Bad connection? No double sale.', 'If a payment reply gets lost, retry it safely. It is recorded once.');
  { const b = boxes.once; image(pic('once.png'), b.x, b.y, b.cw, b.ch, { alt: 'One receipt for 135 MAD, stamped recorded once' }); }
  text('Confirmed. Recorded once.', 0, 772, 1920, 66, { size: 46, bold: true, color: K.money, align: 'center' });
  const arrow = { text: '    →    ', options: { color: DIM } };
  text([{ text: 'Confirm payment…' }, arrow, { text: 'Connection lost', options: { color: K.alert } }, arrow, { text: 'Retry payment', options: { color: K.arrow } }, arrow, { text: 'Recorded once', options: { color: K.money } }], 0, 872, 1920, 42, { size: 28, align: 'center' });
  claim(2, 'Made for your counter.', 'Built around how a small shop really trades.');
  [[['Prices in MAD', 'Cash or TPE', 'Discounts', 'Refunds', 'Receipts'], GOLD], [['Supplier orders', 'Pending payments', 'Low-stock levels', 'CSV and JSON', 'Bulk edits'], K.white], [['Cosmetics', 'Clothing', 'Electronics', 'Mini-markets', 'Instagram sellers'], K.lilac]].forEach(([row, color], r) => {
    const widths = row.map((w) => Math.round(w.length * 18.5 + 76));
    let x = 960 - (widths.reduce((a, b) => a + b, 0) + 22 * (row.length - 1)) / 2;
    row.forEach((label, i) => { pill(label, x, 440 + r * 160, widths[i], 92, { size: 32, color, fill: '17192F', line: '34385C' }); x += widths[i] + 22; });
  });

  // ───────────── 10 · behind the experience
  slide(10, 0, lines(['Serious tools.'], ['Quiet confidence.', { color: FLOW, italic: true }]), { x: 120, y: 372, w: 790, h: 200, size: 76, leading: 0.95, track: -0.035 }, 'morph');
  eyebrow('BEHIND THE EXPERIENCE', 120, 322, 700);
  text('A modern web app, a structured server, a proper database, and AI models served by Groq. Packaged in containers.', 120, 604, 650, 170, { size: 29, color: K.mist, leading: 1.15 });
  [462, 297].forEach((r) => shape(S.ellipse, 1330 - r, 540 - r, r * 2, r * 2, { line: '262A40' }));
  [[['Tailwind CSS', 'tailwindcss'], ['NestJS', 'nestjs'], ['PostgreSQL', 'postgresql'], ['Docker', 'docker']], [['Next.js', 'nextdotjs'], ['React', 'react'], ['TypeScript', 'typescript']]].forEach((ring, n) => {
    ring.forEach(([label, key], i) => {
      const a = (n ? 1 : 0.8) + (i / ring.length) * Math.PI * 2, r = n ? 297 : 462, cx = 1330 + Math.cos(a) * r, cy = 540 + Math.sin(a) * r;
      shape(S.ellipse, cx - 50, cy - 50, 100, 100, { fill: K.night, line: '363A55' });
      image(pic(`logo-${key}.png`), cx - 24, cy - 24, 48, 48, { alt: `${label} logo` });
      text(label, cx - 110, cy + 58, 220, 28, { size: 20, bold: true, color: 'BABCC8', align: 'center' });
    });
  });
  mark(1192, 464, 264);

  // ───────────── 11 · live demo
  slide(11, 0, 'See it live.', { x: 0, y: 316, w: 1920, h: 196, size: 160, align: 'center', track: -0.035 }, 'morph');
  eyebrow('ENOUGH TALKING', 0, 266, 1920, { align: 'center' });
  text('Open a session  →  ring up a sale  →  refund it  →  close the day.', 0, 532, 1920, 46, { size: 32, color: K.mist, align: 'center' });
  pill('Launch SellerFlow  ↗', 690, 644, 540, 118, { size: 36, fill: '5F47EA', glow: HEX.brand });
  hotspot(690, 644, 540, 118, { url: DEMO_URL, tooltip: 'Open the running app' }, 'Launch SellerFlow link');
  text(`Opens ${DEMO_URL}. Start the app first.`, 0, 806, 1920, 34, { size: 22, color: '9A9DB4', align: 'center' });
  corner();

  // ───────────── 12 · the vision
  slide(12, 0, lines(['Every small shop'], ['deserves to know'], ['its own numbers.', { color: GOLD }]), { x: 0, y: 230, w: 1920, h: 420, size: 120, align: 'center', leading: 0.9, track: -0.035 });
  slide(12, 1, lines(['Today it keeps the record.'], ['Next, it explains it.', { color: FLOW, italic: true }]), { x: 0, y: 270, w: 1920, h: 230, size: 90, align: 'center', leading: 0.95, track: -0.035 });
  eyebrow('WHERE WE’RE GOING', 0, 210, 1920, { align: 'center' });
  text('Accounting views that run on your live sales, and an assistant that answers from your own business data.', 410, 540, 1100, 140, { size: 32, color: K.mist, align: 'center', leading: 1.2 });
  slide(12, 2, 'Every dirham accounted for.', { x: 0, y: 642, w: 1920, h: 140, size: 108, align: 'center', track: -0.035 });
  mark(700, 95, 600);
  image(asset('wordmark.png'), 610, 465, 700, (700 * 115) / 785, { name: '!!wordmark', alt: 'SellerFlow' });
  text('Thank you.', 0, 834, 1920, 44, { size: 30, color: K.mist, align: 'center' });
  pill('↺  Restart the story', 780, 916, 360, 68, { size: 22, color: 'D6D8E2', line: '5C6076' });
  hotspot(780, 916, 360, 68, { slide: 1, tooltip: 'Back to the first slide' }, 'Restart link');

  // ───────────── write, theme colours, transitions
  const file = path.join(root, 'exports', ed.file);
  await pres.writeFile({ fileName: file });
  const zip = await JSZip.loadAsync(fs.readFileSync(file));

  // pptxgenjs sets the theme fonts but keeps the stock Office colours: write the deck's own palette
  const themePart = 'ppt/theme/theme1.xml';
  const scheme = `<a:clrScheme name="${THEME.name}">${Object.entries(THEME.colors).map(([slot, hex]) => `<a:${slot}><a:srgbClr val="${hex}"/></a:${slot}>`).join('')}</a:clrScheme>`;
  const themed = (await zip.file(themePart).async('string'))
    .replace(/<a:clrScheme\b[\s\S]*?<\/a:clrScheme>/, () => scheme)
    .replace(/(<a:(?:theme|fontScheme)\b[^>]*?\bname=")[^"]*"/g, `$1${THEME.name}"`);
  if (!themed.includes(scheme)) throw new Error(`no colour scheme to replace in ${themePart}`);
  zip.file(themePart, themed);

  const P = {
    fade: '<p:fade/>', 'push-left': '<p:push dir="l"/>', 'push-up': '<p:push dir="u"/>', zoom: '<p:zoom dir="in"/>', circle: '<p:circle/>',
  };
  const transition = (move) => {
    if (!ed.morph) return '<p:transition spd="med"><p:fade/></p:transition>';
    if (move !== 'morph') return `<p:transition spd="med">${P[move]}</p:transition>`;
    return '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" Requires="p159"><p:transition spd="slow" xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" p14:dur="1400"><p159:morph option="byObject"/></p:transition></mc:Choice><mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>';
  };
  for (let n = 1; n <= count; n++) {
    const part = `ppt/slides/slide${n}.xml`, xml = await zip.file(part).async('string');
    if (!xml.includes('</p:clrMapOvr>')) throw new Error(`unexpected slide XML in ${part}`);
    zip.file(part, xml.replace('</p:clrMapOvr>', () => `</p:clrMapOvr>${transition(moves[n - 1])}`));
  }
  // the same picture is used on many slides: keep one copy of each
  const first = new Map(), alias = new Map();
  for (const name of Object.keys(zip.files).filter((f) => f.startsWith('ppt/media/') && !zip.files[f].dir)) {
    const hash = crypto.createHash('sha1').update(await zip.file(name).async('nodebuffer')).digest('hex') + path.extname(name);
    if (first.has(hash)) { alias.set(path.basename(name), path.basename(first.get(hash))); zip.remove(name); }
    else first.set(hash, name);
  }
  for (const rel of Object.keys(zip.files).filter((f) => f.endsWith('.rels'))) {
    const xml = await zip.file(rel).async('string');
    zip.file(rel, xml.replace(/media\/([^"]+)"/g, (m, name) => (alias.has(name) ? `media/${alias.get(name)}"` : m)));
  }
  // folder entries in the archive can stop cloud services from opening or co-editing a deck
  for (const name of Object.keys(zip.files)) if (zip.files[name].dir) delete zip.files[name];
  fs.writeFileSync(file, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  fs.writeFileSync(path.join(art, `${ed.file}.texts.json`), JSON.stringify(texts));
  console.log(ed.file, count, 'slides,', layouts.size, 'layouts,', (fs.statSync(file).size / 1e6).toFixed(1), 'MB');
}

for (const ed of EDITIONS) await build(ed);

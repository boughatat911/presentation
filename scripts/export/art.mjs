// Captures the artwork for the PowerPoint / Google Slides decks from the built web deck.
// Run `npm run build` first. No server needed: files in dist/ are served to the browser directly.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as lucide from 'lucide-react';
import * as si from 'simple-icons';

const root = path.resolve(import.meta.dirname, '../..');
const out = path.join(root, 'exports/art');
fs.mkdirSync(out, { recursive: true });
const boxes = {};
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff' };

const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
await ctx.route('http://deck.local/**', (route) => {
  const file = path.join(root, 'dist', new URL(route.request().url()).pathname);
  if (!fs.existsSync(file)) return route.fulfill({ status: 404 });
  route.fulfill({ body: fs.readFileSync(file), contentType: types[path.extname(file)] ?? 'application/octet-stream' });
});
const errors = [];

async function open(slide, step, wait = 5200) {
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`http://deck.local/index.html#${slide}`, { waitUntil: 'load' });
  for (let i = 0; i < step; i++) { await page.waitForTimeout(250); await page.keyboard.press('ArrowRight'); }
  await page.waitForTimeout(wait);
  await page.addStyleTag({ content: 'main > *:not(:first-child){display:none!important}' });
  return page;
}
const clear = 'html,body,#root,main,main>div,main>div>div{background:transparent!important} main>div>div>div:first-child,main>div>div>img{display:none!important}';

/** Screenshot one element on a transparent background, with room for its shadow. */
async function element(page, handle, name, pad = 90, extraCss = '') {
  await handle.evaluate((el) => el.classList.add('keep'));
  const style = await page.addStyleTag({ content: `${clear} section *{visibility:hidden!important} section .keep, section .keep *{visibility:visible!important} ${extraCss}` });
  await page.waitForTimeout(350);
  const b = await handle.boundingBox();
  const x = Math.max(0, b.x - pad), y = Math.max(0, b.y - pad);
  const clip = { x, y, width: Math.min(1920, b.x + b.width + pad) - x, height: Math.min(1080, b.y + b.height + pad) - y };
  await page.screenshot({ path: `${out}/${name}.png`, clip, omitBackground: true });
  // offsets are measured from the element, so the builder can place the element itself exactly
  boxes[name] = { w: b.width, h: b.height, left: b.x - clip.x, top: b.y - clip.y, x: clip.x, y: clip.y, cw: clip.width, ch: clip.height };
  await handle.evaluate((el) => el.classList.remove('keep'));
  await style.evaluate((s) => s.remove());
}

// ---- backgrounds (base colour, lights, flow line)
for (let n = 1; n <= 12; n++) {
  const page = await open(n, n === 12 ? 2 : 0, n >= 11 ? 6000 : 2600);
  let css = 'main>div>div>img{display:none!important} .grain{display:none!important} section{display:none!important}';
  if (n === 11) css = 'main>div>div>img,.grain{display:none!important} section>div>div:not(:first-child){display:none!important}';
  if (n === 12) css = 'main>div>div>img,.grain{display:none!important} section>div>div:not([aria-hidden]){display:none!important}';
  await page.addStyleTag({ content: css });
  if (n === 1) await page.evaluate(() => {
    const d = document.createElement('div');
    d.style.cssText = 'position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(255,255,255,.035) 0 3px,transparent 3px 46px)';
    document.querySelector('main>div>div').appendChild(d);
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/bg${String(n).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 88, scale: 'css' });
  await page.close();
}

// ---- slide 2: the five objects on the desk, sharp and out of focus
{
  const page = await open(2, 0);
  const reset = 'section>div>div:first-child, section .origin-top-left{transform:none!important}';
  await page.addStyleTag({ content: reset });
  const things = await page.$$('section .origin-top-left > div');
  const names = ['notebook', 'chat', 'sheet', 'receipt', 'sticky'];
  for (let i = 0; i < things.length; i++) {
    await element(page, things[i], names[i], 70);
    await element(page, things[i], `${names[i]}-dim`, 70, 'section .keep{opacity:.22!important;filter:blur(5px)!important}');
  }
  await page.close();
}

// ---- slide 5: the "after" cards
for (let k = 0; k < 3; k++) {
  const page = await open(5, k);
  await element(page, await page.$('section [class*="w-[740px]"]'), `after${k}`, 80);
  await page.close();
}

// ---- slide 7: the five product replicas
for (let k = 0; k < 5; k++) {
  const page = await open(7, k, 6000);
  const panel = (await page.$$('section [class*="rounded-[30px]"]')).at(-1);
  if (k === 0) {                                   // show a sale being built, not the success screen
    await page.getByText('Sale completed').click();
    await page.waitForTimeout(900);
    const add = page.getByRole('button', { name: /Add to sale/ });
    for (const i of [0, 1, 2]) { await add.nth(i).click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(900);
  }
  if (k === 3) { await page.getByRole('button', { name: 'Manager', exact: true }).click(); await page.waitForTimeout(900); }
  await page.mouse.move(5, 5);
  await element(page, panel, `feature${k}`, 70);
  await page.close();
}

// ---- slide 8: the six stations of the journey
for (let k = 0; k < 6; k++) {
  const page = await open(8, k, 5600);
  const card = (await page.$$('section [class*="w-[620px]"]'))[k];
  await card.evaluate((el) => el.parentElement.style.setProperty('transform', 'none', 'important'));
  await element(page, card, `station${k}`, 70);
  await element(page, card, `station${k}-dim`, 70, 'section .keep{opacity:.3!important}');
  await page.close();
}

// ---- slide 9: the receipt that is recorded once
{
  const page = await open(9, 1, 5600);
  await element(page, await page.$('section [class*="h-[390px]"]'), 'once', 90);
  await page.close();
}

// ---- everything drawn from scratch: overlays, journey line, camera crops, handwriting, icons
const page = await ctx.newPage();
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(root, 'node_modules/@fontsource/caveat/files', f)).toString('base64')}`;
async function svg(name, w, h, inner, scale = 2) {
  const doc = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
  const url = await page.evaluate(async ({ data, w, h }) => {
    const img = new Image(); img.src = data; await img.decode();
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    c.getContext('2d').drawImage(img, 0, 0, w, h);
    return c.toDataURL('image/png');
  }, { data: `data:image/svg+xml;base64,${Buffer.from(doc).toString('base64')}`, w: w * scale, h: h * scale });
  fs.writeFileSync(`${out}/${name}.png`, Buffer.from(url.split(',')[1], 'base64'));
}
const fade = (id, x1, y1, x2, y2, mid) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="#0b0e1a"/><stop offset=".5" stop-color="#0b0e1a" stop-opacity="${mid}"/><stop offset="1" stop-color="#0b0e1a" stop-opacity="0"/></linearGradient>`;
await svg('shade-left', 1000, 1080, `<defs>${fade('g', 0, 0, 1, 0, 0.7)}</defs><rect width="1000" height="1080" fill="url(#g)"/>`, 1);
await svg('shade-bottom', 1920, 430, `<defs>${fade('g', 0, 1, 0, 0, 0.85)}</defs><rect width="1920" height="430" fill="url(#g)"/>`, 1);
await svg('after-bg', 860, 640, '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4f46e5"/><stop offset=".7" stop-color="#763eeb"/><stop offset="1" stop-color="#8b4cf0"/></linearGradient></defs><rect width="860" height="640" rx="36" fill="url(#g)"/>');
// "one sale moves everything": the four connectors, each with a travelling dot
const nodes = [[330, 380], [1590, 380], [330, 890], [1590, 890]];
await svg('onesale-lines', 1920, 1080, nodes.map(([x, y]) => {
  const mx = (960 + x) / 2, t = 0.62, u = 1 - t;
  const px = u ** 3 * 960 + 3 * u * u * t * mx + 3 * u * t * t * mx + t ** 3 * x, py = u ** 3 * 635 + 3 * u * u * t * 635 + 3 * u * t * t * y + t ** 3 * y;
  return `<path d="M 960 635 C ${mx} 635, ${mx} ${y}, ${x} ${y}" fill="none" stroke="#7d74ff" stroke-width="3"/><circle cx="${px}" cy="${py}" r="9" fill="#f59e2b"/>`;
}).join(''), 1);

const GAP = 900, Y = [630, 600, 650, 610, 640, 590];
const line = `M -600 760 C -300 760, -250 ${Y[0]}, 0 ${Y[0]} ` + Y.slice(1).map((y, i) => { const x = (i + 1) * GAP; return `C ${x - GAP / 2} ${Y[i]}, ${x - GAP / 2} ${y}, ${x} ${y}`; }).join(' ') + ` C ${5 * GAP + 400} ${Y[5]}, ${5 * GAP + 500} 300, ${5 * GAP + 960} 180`;
for (let k = 0; k < 6; k++) {
  await svg(`path${k}`, 1920, 1080, `<defs><filter id="glow" x="-0.02" y="-0.3" width="1.04" height="1.6"><feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="#f59e2b" flood-opacity=".8"/></filter></defs><g transform="translate(${960 - k * GAP} 330)"><path d="${line}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="5"/><path d="${line}" pathLength="1" stroke-dasharray="${(k + 0.75) / 6.5} 2" fill="none" stroke="#f59e2b" stroke-width="7" stroke-linecap="round" filter="url(#glow)"/></g>`, 1);
}

const TOUR = [['landing', 0.5, 0.5, 1], ['dashboard', 0.585, 0.5, 1.22], ['caisse', 0.84, 0.62, 1.75], ['inventory', 0.585, 0.34, 1.22], ['purchases', 0.585, 0.42, 1.22]];
for (const [shot, fx, fy, z] of TOUR) {
  const W = 1500, H = 937.5;
  const clamp = (v, size) => Math.min(0, Math.max(size - size * z, size / 2 - v * size * z));
  const data = `data:image/png;base64,${fs.readFileSync(path.join(root, `public/shots/${shot}.png`)).toString('base64')}`;
  const url = await page.evaluate(async ({ data, left, top, size }) => {
    const img = new Image(); img.src = data; await img.decode();
    const c = document.createElement('canvas'); c.width = 2160; c.height = 1350;
    c.getContext('2d').drawImage(img, left * img.width, top * img.height, size * img.width, size * img.height, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.9);
  }, { data, left: -clamp(fx, W) / (z * W), top: -clamp(fy, H) / (z * H), size: 1 / z });
  fs.writeFileSync(`${out}/tour-${shot}.jpg`, Buffer.from(url.split(',')[1], 'base64'));
}

// handwriting, as pictures, for the PowerPoint deck (Caveat is not installed on most computers)
export const HAND = [
  ...['somewhere in the notebook', 'count it again', 'go look at the shelf', 'ask me next month'].map((t, i) => [`ask${i}`, t, 46, '#ff5d6c']),
  ...[['1845 … 1690 …', 'recount the coins', 'find the receipts', 'was Hajar’s paid?', 'give up. go home.'], ['“do we have gloves?”', 'go check the back', 'customer leaves', 'order… how many?', 'forgot to order'], ['who sold the argan?', '“not me”', 'who gave a refund?', '“I don’t remember”', 'awkward silence']]
    .flatMap((lines, s) => lines.map((t, i) => [`before${s}-${i}`, t, 58, i === 4 ? '#ff5d6c' : '#f4ecd8'])),
];
for (const [name, text, size, colour] of HAND) {
  await page.setViewportSize({ width: 900, height: 120 });
  await page.setContent(`<style>@font-face{font-family:Hand;src:url(${font('caveat-latin-500-normal.woff2')})}html,body{margin:0;background:transparent}</style><span id="t" style="display:inline-block;font:${size}px/${Math.round(size * 1.35)}px Hand;color:${colour};white-space:nowrap;padding:0 8px">${text}</span>`);
  await page.evaluate(() => document.fonts.ready);
  const b = await (await page.$('#t')).boundingBox();
  await page.screenshot({ path: `${out}/${name}.png`, clip: b, omitBackground: true });
  boxes[name] = { w: b.width, h: b.height };
}

for (const [name, colour] of [['ShoppingBag', '#fff'], ['Boxes', '#fff'], ['Banknote', '#fff'], ['History', '#fff'], ['ChartColumn', '#fff']]) {
  await svg(`icon-${name}`, 128, 128, renderToStaticMarkup(createElement(lucide[name], { size: 128, color: colour, strokeWidth: 1.8 })));
}
const COLOURS = { siNextdotjs: '#ffffff', siNestjs: '#ea4a68', siPostgresql: '#6d94d6' };
for (const key of ['siNextdotjs', 'siReact', 'siTypescript', 'siTailwindcss', 'siNestjs', 'siPostgresql', 'siDocker']) {
  await svg(`logo-${key.slice(2).toLowerCase()}`, 128, 128, `<svg width="128" height="128" viewBox="0 0 24 24" fill="${COLOURS[key] ?? '#' + si[key].hex}"><path d="${si[key].path}"/></svg>`);
}

fs.writeFileSync(`${out}/boxes.json`, JSON.stringify(boxes, null, 1));
await browser.close();
console.log(fs.readdirSync(out).length, 'files;', errors.length ? errors : 'no page errors');

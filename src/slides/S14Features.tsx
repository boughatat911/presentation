import { AnimatePresence, motion } from 'motion/react';
import { Banknote, Check, CreditCard, Minus, Paperclip, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import Dashboard from './S15Dashboard';
import Trust from './S13Trust';
import Employees from './S15Employees';
import type { SlideProps } from '../engine/context';
import type { Member } from '../team';
import { Count, EASE, Fade, Reveal, Sample, SpeakerTag, useSequence } from '../ui/kit';

// owner: who built it (README contributions + git), and who presents it
const FEATURES: { name: string; owner: Member['id']; area: string; can: string; solves: string; matters: string }[] = [
  { name: 'Ring it up.', owner: 'naoufal', area: 'Built the caisse', can: 'Tap products, add a discount, take cash or card terminal.', solves: 'Mental maths and forgotten lines.', matters: 'The queue moves, and the change is right.' },
  { name: 'Stock keeps itself.', owner: 'naoufal', area: 'Built the inventory', can: 'Sell, and the shelf count drops on its own. A full refund puts it back.', solves: 'Counting boxes to know what you have.', matters: 'You reorder before the shelf is empty.' },
  { name: 'Close with proof.', owner: 'naoufal', area: 'Built the caisse', can: 'Count the drawer and see the difference instantly.', solves: 'The nightly “where did it go?”', matters: 'Every session ends with a clear answer.' },
  { name: 'Restock with a record.', owner: 'oussama', area: 'Built purchases', can: 'Log what you bought, from whom, at what cost.', solves: 'Supplier debts living in a drawer of receipts.', matters: 'Stock and average cost update, and nothing unpaid is forgotten.' },
  { name: 'Books that write themselves.', owner: 'yahya', area: 'Built the accounting engine', can: 'Every sale becomes balanced entries, with VAT split out.', solves: 'Rebuilding the books from paper at month end.', matters: 'Journal, VAT, CPC and Bilan from data you already entered.' },
  { name: 'Ask. Even with a photo.', owner: 'soufiane', area: 'Built the AI assistant', can: 'Chat with a business assistant, or show it a picture.', solves: 'Being stuck with a question and nobody to ask.', matters: 'A second pair of eyes, whenever you want it.' },
  { name: 'Bring your team.', owner: 'ayoub', area: 'Built teams and permissions', can: 'Invite by email, give a role, and decide what it can view, create, edit or delete.', solves: 'One shared login, and no idea who did what.', matters: 'Every sale carries a name.' },
];

const surface = 'rounded-[30px] bg-white text-slate-900 shadow-[0_60px_120px_-30px_rgba(80,72,228,.6)]';

const ITEMS = [{ n: 'Argan Oil', p: 95 }, { n: 'Black Soap', p: 40 }, { n: 'Ghassoul Clay', p: 35 }, { n: 'Rose Water', p: 55 }];

function Counter() {
  const [cart, setCart] = useState<number[]>([]);
  const [method, setMethod] = useState<'cash' | 'tpe'>('cash');
  const [paid, setPaid] = useState(false);
  const [phase] = useSequence(5, 650, 0, 900);
  const [touched, setTouched] = useState(false);
  useEffect(() => { if (touched) return; setCart([0, 1, 2].slice(0, Math.min(phase, 3))); setPaid(phase >= 4); }, [phase, touched]);
  const total = cart.reduce((s, i) => s + ITEMS[i].p, 0);
  const received = Math.ceil(total / 100) * 100;
  const add = (i: number) => { setTouched(true); setPaid(false); setCart((c) => [...c, i]); };
  return (
    <div className={`${surface} flex h-full overflow-hidden`}>
      <div className="grid w-[470px] grid-cols-2 content-start gap-4 p-7">
        {ITEMS.map((it, i) => (
          <motion.button key={it.n} whileTap={{ scale: 0.92 }} onClick={() => add(i)} className="rounded-2xl border border-slate-200 p-5 text-left hover:border-indigo-400">
            <div className="text-[22px] font-semibold">{it.n}</div><div className="mt-1 text-[26px] font-bold">{it.p} MAD</div>
            <div className="mt-4 rounded-xl bg-indigo-600 py-2.5 text-center text-[17px] font-semibold text-white">Add to sale{cart.filter((c) => c === i).length ? ` (${cart.filter((c) => c === i).length})` : ''}</div>
          </motion.button>
        ))}
      </div>
      <div className="relative flex flex-1 flex-col border-l border-slate-100 bg-slate-50 p-7">
        <div className="flex justify-between text-[24px] font-bold">Current sale <button className="text-[17px] font-medium text-slate-400" onClick={() => { setTouched(true); setCart([]); setPaid(false); }}>Clear</button></div>
        <div className="mt-3 flex-1 overflow-hidden">
          <AnimatePresence>{cart.slice(-6).map((c, k) => <motion.div layout key={`${k}-${c}`} initial={{ x: -90, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0 }} className="flex justify-between border-b border-slate-200 py-2.5 text-[20px]"><span>{ITEMS[c].n}</span><b>{ITEMS[c].p}</b></motion.div>)}</AnimatePresence>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {(['cash', 'tpe'] as const).map((m) => <button key={m} onClick={() => { setTouched(true); setMethod(m); }} className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-[19px] font-semibold ${method === m ? 'border-indigo-400 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-white'}`}>{m === 'cash' ? <Banknote size={22} /> : <CreditCard size={22} />}{m === 'cash' ? 'Cash' : 'TPE'}</button>)}
        </div>
        <div className="mt-4 flex items-end justify-between text-[22px]"><span>Total to pay</span><b className="text-[50px] leading-none"><Count to={total} duration={0.5} /> <span className="text-[22px]">MAD</span></b></div>
        {method === 'cash' && total > 0 && <div className="mt-1 flex justify-between text-[19px] text-emerald-700"><span>Received {received} · Change</span><b>{received - total} MAD</b></div>}
        <button disabled={!total} onClick={() => { setTouched(true); setPaid(true); }} className="mt-4 rounded-xl bg-indigo-600 py-4 text-[21px] font-bold text-white disabled:opacity-40">Confirm payment</button>
        <AnimatePresence>{paid && (
          <motion.button onClick={() => { setTouched(true); setPaid(false); setCart([]); }} initial={{ clipPath: 'circle(0% at 50% 92%)' }} animate={{ clipPath: 'circle(150% at 50% 92%)' }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }} className="absolute inset-0 flex flex-col items-center justify-center bg-emerald-600 text-white">
            <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.25, type: 'spring' }} className="rounded-full bg-white p-5 text-emerald-600"><Check size={60} strokeWidth={3} /></motion.div>
            <div className="mt-6 text-[36px] font-bold">Sale completed</div>
            <div className="mt-2 text-[22px] opacity-80">{total} MAD · {method === 'cash' ? `change ${received - total} MAD` : 'card terminal'}</div>
          </motion.button>
        )}</AnimatePresence>
      </div>
    </div>
  );
}

function Shelf() {
  const [phase] = useSequence(5, 700, 0, 900);
  const [delta, setDelta] = useState(0);
  const stock = Math.max(0, Math.min(18, 14 - phase + delta));
  const low = stock <= 10;
  return (
    <div className={`${surface} h-full p-12`}>
      <div className="flex items-start justify-between">
        <div><div className="text-[34px] font-bold">Rose Water Spray</div><div className="text-[21px] text-slate-500">Minimum level: 10</div></div>
        <motion.div key={String(low)} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5 }} className={`rounded-full px-6 py-2.5 text-[22px] font-bold ${low ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>{low ? '⚠ Low stock' : 'In stock'}</motion.div>
      </div>
      <div className="mt-10 grid h-[280px] grid-cols-9 content-end gap-x-4 gap-y-5 border-b-[14px] border-slate-200 pb-1">
        {Array.from({ length: 18 }, (_, i) => (
          <motion.div key={i} className="flex flex-col items-center" animate={{ opacity: i < stock ? 1 : 0.08, y: i < stock ? 0 : -34, rotate: i < stock ? 0 : 14 }} transition={{ duration: 0.6, ease: EASE }}>
            <div className="h-4 w-6 rounded-t bg-slate-700" />
            <div className="h-[104px] w-[56px] rounded-2xl" style={{ background: low ? 'linear-gradient(160deg,#fcd34d,#f59e2b)' : 'linear-gradient(160deg,#a998fa,#5048e4)' }} />
          </motion.div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between">
        <div className="text-[100px] font-extrabold leading-none tracking-tight"><span className="tnum">{stock}</span><span className="ml-3 text-[28px] font-semibold text-slate-400">units</span></div>
        <div className="flex gap-4">
          <button onClick={() => setDelta((d) => d - 1)} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 text-[21px] font-bold text-white"><Minus size={22} /> Sell one</button>
          <button onClick={() => setDelta((d) => d + 1)} className="flex items-center gap-2 rounded-xl border border-slate-200 px-7 py-4 text-[21px] font-bold"><RotateCcw size={20} /> Refund one</button>
        </div>
      </div>
    </div>
  );
}

function Drawer() {
  const expected = 1845;
  const [phase] = useSequence(3, 1500, 0, 700);
  const [manual, setManual] = useState<number | null>(null);
  const counted = manual ?? [1500, 1690, 1845][phase];
  const diff = counted - expected;
  return (
    <div className={`${surface} h-full p-12`}>
      <div className="text-[26px] font-semibold text-slate-500">Expected cash</div>
      <div className="tnum text-[64px] font-extrabold">1,845.00 <span className="text-[26px] text-slate-400">MAD</span></div>
      <label className="mt-8 block text-[26px] font-semibold text-slate-500" htmlFor="counted">Counted cash — drag to count</label>
      <div className="tnum text-[104px] font-extrabold leading-tight text-indigo-600"><Count from={1500} to={counted} duration={0.5} decimals={2} /></div>
      <input id="counted" data-noswipe type="range" min={1500} max={2000} step={5} value={counted} onChange={(e) => setManual(Number(e.target.value))} onPointerUp={(e) => e.currentTarget.blur()} className="mt-2 w-full accent-indigo-600" style={{ height: 30 }} />
      <motion.div animate={{ backgroundColor: diff ? '#fef2f2' : '#ecfdf5', color: diff ? '#dc2626' : '#047857' }} className="mt-8 flex items-center justify-between rounded-2xl px-9 py-8">
        <span className="text-[30px] font-bold">{diff === 0 ? '✓ It matches' : diff < 0 ? 'Missing from drawer' : 'Extra in drawer'}</span>
        <span className="tnum text-[54px] font-extrabold">{diff > 0 ? '+' : ''}{diff.toFixed(2)}</span>
      </motion.div>
    </div>
  );
}

// sections and actions of the real permission matrix (permissions/enums); the switches are an example setup
const SECTIONS = ['Caisse', 'Sales', 'Inventory', 'Expenses', 'Accounting'];
const ROLES: Record<string, number[][]> = {
  Cashier: [[1, 1, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]],
  Manager: [[1, 1, 1, 0], [1, 1, 1, 0], [1, 1, 1, 1], [1, 1, 0, 0], [1, 0, 0, 0]],
  Accountant: [[0, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 1, 1, 1], [1, 1, 1, 0]],
};

function Keys() {
  const names = Object.keys(ROLES);
  const [phase] = useSequence(3, 1700, 0, 1400);
  const [picked, setPicked] = useState<string | null>(null);
  const role = picked ?? names[phase];
  const [grid, setGrid] = useState(ROLES);
  return (
    <div className={`${surface} h-full px-12 py-10`}>
      <div className="flex gap-3 rounded-2xl bg-slate-100 p-2">
        {names.map((n) => <button key={n} onClick={() => setPicked(n)} className="relative flex-1 py-4 text-[24px] font-bold">{role === n && <motion.span layoutId="role" className="absolute inset-0 rounded-xl bg-indigo-600" />}<span className={`relative ${role === n ? 'text-white' : 'text-slate-500'}`}>{n}</span></button>)}
      </div>
      <div className="mt-7 grid grid-cols-[1fr_repeat(4,112px)] items-center text-center text-[16px] font-bold uppercase tracking-widest text-slate-400"><span /><span>View</span><span>Create</span><span>Edit</span><span>Delete</span></div>
      {SECTIONS.map((sec, r) => (
        <div key={sec} className="grid grid-cols-[1fr_repeat(4,112px)] items-center border-b border-slate-100 py-[18px]">
          <span className="text-[30px] font-semibold">{sec}</span>
          {grid[role][r].map((on, c) => (
            <button key={c} aria-label={`${role} ${sec} permission ${c + 1}`} aria-pressed={!!on} onClick={() => { setPicked(role); setGrid((g) => ({ ...g, [role]: g[role].map((row, i) => row.map((v, j) => (i === r && j === c ? 1 - v : v))) })); }}
              className={`mx-auto flex h-[42px] w-[78px] rounded-full p-[5px] transition-colors duration-500 ${on ? 'justify-end bg-indigo-600' : 'justify-start bg-slate-300'}`}>
              <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 32 }} className="h-8 w-8 rounded-full bg-white shadow" />
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

function Assistant() {
  const answer = ['A shelf of bottled cosmetic products.', 'Front labels are facing different ways', 'One row has visible gaps', 'Takeaway: restock and face the front row.'];
  const [phase] = useSequence(7, 550, 0, 800);
  return (
    <div className={`${surface} flex h-full flex-col p-10`}>
      <div className="rounded-2xl rounded-bl-md bg-slate-100 px-7 py-4 text-[22px]">Hello! I'm your SellerFlow AI assistant. How can I help you today?</div>
      <AnimatePresence>{phase >= 1 && (
        <motion.div initial={{ opacity: 0, y: 40, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="ml-auto mt-5 w-[330px] rounded-2xl rounded-br-md bg-indigo-600 p-4 text-white">
          <div className="relative flex h-[130px] items-end justify-center gap-3 overflow-hidden rounded-xl bg-[#e9e2d3] pb-3">
            {[84, 96, 70, 0, 90].map((h, i) => <div key={i} className="w-9 rounded-t-lg" style={{ height: h, background: ['#8a5a2b', '#c9973f', '#d98c8c', 'transparent', '#6b7f4e'][i] }} />)}
            {phase === 2 && <motion.div className="absolute inset-y-0 w-2 bg-arrow shadow-[0_0_30px_12px_rgba(245,158,43,.7)]" initial={{ left: 0 }} animate={{ left: '100%' }} transition={{ duration: 0.7, repeat: Infinity, repeatType: 'reverse' }} />}
          </div>
          <div className="mt-3 text-[21px]">What do you notice on this shelf?</div>
        </motion.div>
      )}</AnimatePresence>
      {phase >= 3 && (
        <div className="mt-5 rounded-2xl rounded-bl-md bg-slate-100 px-7 py-5 text-[22px] leading-[38px]">
          <div className="mb-1 flex items-center gap-2 font-bold text-indigo-600"><Sparkles size={22} /> SellerFlow AI</div>
          {answer.slice(0, phase - 2).map((l, i) => <Fade key={l} y={10}><div className={i === 3 ? 'mt-1 font-bold' : ''}>{i === 1 || i === 2 ? '• ' : ''}{l}</div></Fade>)}
        </div>
      )}
      <div className="mt-auto flex items-center gap-4 border-t border-slate-100 pt-6 text-slate-400"><Paperclip /><div className="flex-1 rounded-xl border border-slate-200 px-5 py-3.5 text-[20px]">Ask your business assistant…</div><div className="rounded-xl bg-indigo-600 p-3.5 text-white"><Plus /></div></div>
    </div>
  );
}

function Supplier() {
  // weighted average cost, as purchases.service does: (34 × 45 + 40 × 47) / 74 = 46.08
  const [phase] = useSequence(5, 900, 0, 900);
  const [paid, setPaid] = useState<boolean | null>(null);
  const isPaid = paid ?? phase >= 4;
  const received = phase >= 1;
  return (
    <div className={`${surface} flex h-full flex-col p-11`}>
      <div className="flex items-center justify-between">
        <div className="text-[34px] font-bold">New purchase</div>
        <motion.span key={String(isPaid)} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5 }} className={`rounded-full px-6 py-2 text-[21px] font-bold ${isPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{isPaid ? 'Paid' : 'Pending'}</motion.span>
      </div>
      <div className="mt-6 flex items-center gap-4 rounded-2xl bg-slate-50 px-6 py-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-[19px] font-bold text-white">SA</span>
        <div><div className="text-[24px] font-semibold">Souss Argan Co-op</div><div className="text-[18px] text-slate-500">Supplier</div></div>
      </div>
      <div className="mt-6 grid grid-cols-[1fr_90px_130px_170px] border-b border-slate-200 pb-3 text-[16px] font-bold uppercase tracking-wider text-slate-400"><span>Product</span><span className="text-right">Qty</span><span className="text-right">Unit cost</span><span className="text-right">Total</span></div>
      <div className="grid grid-cols-[1fr_90px_130px_170px] py-4 text-[23px]"><span className="font-semibold">Argan Oil 100ml</span><span className="text-right">40</span><span className="text-right">47.00</span><span className="text-right font-bold">1,880.00</span></div>
      <div className="mt-3 grid grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 p-6">
          <div className="text-[18px] font-semibold text-slate-500">In stock</div>
          <div className="mt-1 text-[56px] font-extrabold leading-none"><Count from={34} to={received ? 74 : 34} duration={1.2} /> <span className="text-[20px] text-slate-400">units</span></div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200"><motion.div className="h-full rounded-full bg-indigo-600" initial={{ width: '42%' }} animate={{ width: received ? '92%' : '42%' }} transition={{ duration: 1.2, ease: EASE }} /></div>
        </div>
        <div className="rounded-2xl border border-slate-200 p-6">
          <div className="text-[18px] font-semibold text-slate-500">Average cost</div>
          <div className="mt-1 text-[56px] font-extrabold leading-none"><Count from={45} to={phase >= 2 ? 46.08 : 45} duration={1} decimals={2} /> <span className="text-[20px] text-slate-400">MAD</span></div>
          <div className="mt-4 text-[18px] text-slate-500">was 45.00 before this order</div>
        </div>
      </div>
      <button onClick={() => setPaid(!isPaid)} className={`mt-auto rounded-xl py-4 text-[22px] font-bold ${isPaid ? 'border border-slate-200 text-slate-600' : 'bg-indigo-600 text-white'}`}>{isPaid ? 'Mark as pending' : 'Mark as paid'}</button>
    </div>
  );
}

// accounting-trades.service: sale D 3421 / C 7111 / C 4455, then payment D 5161 / C 3421
const ENTRIES: [string, string, string, string][] = [
  ['Sale', '', '', ''], ['3421', 'Customers', '170.00', ''], ['7111', 'Sales of goods', '', '141.67'], ['4455', 'VAT charged', '', '28.33'],
  ['Payment received', '', '', ''], ['5161', 'Cash', '170.00', ''], ['3421', 'Customers', '', '170.00'],
];
const REPORTS = ['Journal', 'General ledger', 'Trial balance', 'VAT', 'CPC', 'Bilan'];

function Books() {
  const [phase] = useSequence(ENTRIES.length + 3, 420, 0, 900);
  return (
    <div className={`${surface} flex h-full flex-col p-11`}>
      <div className="flex items-center justify-between rounded-2xl bg-indigo-50 px-6 py-4">
        <span className="text-[22px] font-semibold text-indigo-700">Sale ORD-1048 · Cash</span>
        <span className="text-[26px] font-extrabold text-indigo-700">170.00 MAD <span className="text-[17px] font-semibold">incl. 20% VAT</span></span>
      </div>
      <div className="mt-6 grid grid-cols-[100px_1fr_140px_140px] border-b border-slate-200 pb-3 text-[16px] font-bold uppercase tracking-wider text-slate-400"><span>Account</span><span /><span className="text-right">Debit</span><span className="text-right">Credit</span></div>
      {ENTRIES.map(([code, name, d, c], i) => (
        <motion.div key={i} initial={false} animate={{ opacity: phase > i ? 1 : 0, x: phase > i ? 0 : -30 }} transition={{ duration: 0.45, ease: EASE }}
          className={name ? 'grid grid-cols-[100px_1fr_140px_140px] border-b border-slate-100 py-[9px] text-[22px]' : 'pt-4 text-[15px] font-bold uppercase tracking-[.2em] text-indigo-500'}>
          {name ? <><span className="tnum font-bold text-slate-500">{code}</span><span className={c ? 'pl-8' : ''}>{name}</span><span className="tnum text-right font-semibold">{d}</span><span className="tnum text-right font-semibold">{c}</span></> : code}
        </motion.div>
      ))}
      <motion.div initial={false} animate={{ opacity: phase > ENTRIES.length ? 1 : 0, scale: phase > ENTRIES.length ? 1 : 0.9 }} className="mt-5 flex items-center justify-between rounded-2xl bg-emerald-50 px-6 py-3.5 text-[21px] font-bold text-emerald-700">
        <span>✓ Balanced</span><span className="tnum">340.00 = 340.00</span>
      </motion.div>
      <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
        {REPORTS.map((r, i) => <motion.span key={r} initial={false} animate={{ backgroundColor: phase > ENTRIES.length + 1 ? '#4f46e5' : '#f1f5f9', color: phase > ENTRIES.length + 1 ? '#ffffff' : '#94a3b8' }} transition={{ delay: phase > ENTRIES.length + 1 ? i * 0.12 : 0 }} className="rounded-full px-5 py-2 text-[18px] font-semibold">{r}</motion.span>)}
      </div>
    </div>
  );
}

const DEMOS = [Counter, Shelf, Drawer, Supplier, Books, Assistant, Keys];

export default function Features({ step }: SlideProps) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence>
        <motion.div key={`n${step}`} aria-hidden className="pointer-events-none absolute -left-[20px] -top-[60px] text-[620px] font-black italic leading-none text-transparent" style={{ WebkitTextStroke: '2px rgba(169,152,250,.16)' }}
          initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -200, opacity: 0 }} transition={{ duration: 1, ease: EASE }}>{step + 1}</motion.div>
      </AnimatePresence>
      {step >= 13 ? <Employees step={step - 13} /> : (step === 1 || step === 3) ? (
        <><Trust step={step === 1 ? 0 : 1} /><SpeakerTag id="naoufal" note="Reliable checkout" /></>
      ) : step >= 6 && step <= 10 ? <Dashboard step={step - 6} /> : <FeatureBody step={step >= 5 ? step - 1 : step >= 2 ? step - 1 : step} />}
    </div>
  );
}

function FeatureBody({ step }: SlideProps) {
  const featureStep = step >= 10 ? step - 5 : step;
  const f = FEATURES[featureStep];
  const Demo = DEMOS[featureStep];
  return (
    <div className="absolute inset-0">


      <SpeakerTag key={`o${step}`} id={f.owner} note={f.area} delay={0.1} className="left-[120px] top-[96px]" />
      <div key={step} className="absolute left-[120px] top-[230px] w-[740px]">
        <h2 className="display text-[80px]"><Reveal text={f.name} /></h2>
        {[['You can', f.can, 'text-lilac'], ['It solves', f.solves, 'text-alert'], ['Why it matters', f.matters, 'text-money']].map(([k, v, c], i) => (
          <Fade key={k} delay={0.35 + i * 0.28} className="mt-9">
            <div className={`text-[17px] font-bold uppercase tracking-[.3em] ${c}`}>{k}</div>
            <div className="mt-2 text-[32px] font-light leading-[1.35] text-white/90">{v}</div>
          </Fade>
        ))}
      </div>

      <div className="absolute left-[920px] top-[170px] h-[720px] w-[880px]" style={{ perspective: 1800 }}>
        <AnimatePresence mode="popLayout">
          <motion.div key={step} className="absolute inset-0" initial={{ rotateY: -50, x: 500, opacity: 0 }} animate={{ rotateY: 0, x: 0, opacity: 1 }} exit={{ rotateY: 35, x: -260, opacity: 0, scale: 0.8 }} transition={{ duration: 0.9, ease: EASE }}>
            <Demo />
          </motion.div>
        </AnimatePresence>
      </div>
      <Sample>{featureStep === 5 ? 'Illustrative conversation' : featureStep === 4 ? 'Replica · real account codes · sample sale' : 'Try it — interactive replica · sample data'}</Sample>
    </div>
  );
}

import { AnimatePresence, motion } from 'motion/react';
import { Banknote, BarChart3, Boxes, History, ReceiptText, ShoppingBag, WifiOff } from 'lucide-react';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal, useSequence } from '../ui/kit';

function OneSale() {
  const nodes = [['Stock goes down', Boxes, 330, 130], ['Drawer goes up', Banknote, 1590, 130], ['History remembers', History, 330, 640], ['Dashboard updates', BarChart3, 1590, 640]] as const;
  return (
    <div className="absolute inset-x-0 top-[250px] h-[800px]">
      <svg viewBox="0 0 1920 800" className="absolute inset-0 h-full w-full" aria-hidden>
        {nodes.map(([n, , x, y], i) => {
          const d = `M 960 385 C ${(960 + x) / 2} 385, ${(960 + x) / 2} ${y}, ${x} ${y}`;
          return <g key={n}>
            <motion.path d={d} fill="none" stroke="#7d74ff" strokeWidth={3} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 1, ease: EASE }} />
            <motion.circle r={9} fill="#f59e2b" initial={{ offsetDistance: '0%', opacity: 0 }} animate={{ offsetDistance: '100%', opacity: [0, 1, 1, 0] }} style={{ offsetPath: `path("${d}")` }} transition={{ delay: 1.5 + i * 0.05, duration: 1.4, repeat: Infinity, repeatDelay: 0.9, ease: 'easeInOut' }} />
          </g>;
        })}
      </svg>
      {nodes.map(([n, Icon, x, y], i) => (
        <Fade key={n} delay={1.4 + i * 0.15} className="absolute w-[420px] -translate-x-1/2 text-center" style={{ left: x, top: y - 52 }}>
          <div className="mx-auto flex h-[104px] w-[104px] items-center justify-center rounded-full border border-lilac/50 bg-panel"><Icon size={46} /></div>
          <div className="mt-4 text-[30px] font-semibold">{n}</div>
        </Fade>
      ))}
      <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.15, 1] }} transition={{ delay: 0.3, duration: 0.8 }} className="absolute left-[825px] top-[250px] flex h-[270px] w-[270px] flex-col items-center justify-center rounded-full shadow-[0_0_120px_rgba(118,62,235,.8)]" style={{ background: 'linear-gradient(140deg,#5546e5,#763eeb)' }}>
        <ShoppingBag size={64} /><div className="mt-3 text-[34px] font-extrabold">One sale</div>
      </motion.div>
    </div>
  );
}

function Once() {
  const [p] = useSequence(4, 1300, 0, 900);
  const states = [['Confirm payment…', 'text-white'], ['Connection lost', 'text-alert'], ['Retry payment', 'text-arrow'], ['Confirmed. Recorded once.', 'text-money']];
  return (
    <div className="absolute inset-x-0 top-[330px] flex flex-col items-center">
      <div className="relative h-[390px] w-[330px]">
        {[1, 2].map((i) => <motion.div key={i} className="absolute inset-0 rounded-xl border-2 border-dashed border-white/40" animate={p === 2 ? { x: i * 100, opacity: 0.6, rotate: i * 8 } : { x: 0, opacity: 0, rotate: 0 }} transition={{ duration: 0.8, ease: EASE }} />)}
        <motion.div animate={{ rotate: p === 1 ? [0, -4, 4, -3, 0] : 0, filter: p === 1 ? 'grayscale(1) brightness(.6)' : 'grayscale(0) brightness(1)' }} className="relative flex h-full flex-col items-center rounded-xl bg-paper p-8 font-mono text-ink shadow-2xl">
          {p === 1 ? <WifiOff size={70} /> : <ReceiptText size={70} />}
          <div className="mt-6 text-[24px] font-bold">RECEIPT</div>
          <div className="mt-4 w-full border-y border-dashed border-ink/40 py-4 text-[22px] leading-10"><div className="flex justify-between"><span>Argan Oil</span><span>95</span></div><div className="flex justify-between"><span>Black Soap</span><span>40</span></div></div>
          <div className="mt-4 flex w-full justify-between text-[28px] font-bold"><span>TOTAL</span><span>135</span></div>
          {p === 3 && <motion.div initial={{ scale: 3, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} transition={{ type: 'spring', bounce: 0.3 }} className="absolute -bottom-8 -right-16 bg-paper rounded-lg border-4 border-emerald-700 px-6 py-1 text-[40px] font-black text-emerald-700">×1</motion.div>}
        </motion.div>
      </div>
      <motion.div key={p} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className={`mt-12 text-[46px] font-bold ${states[p][1]}`}>{states[p][0]}</motion.div>
    </div>
  );
}

function Counter() {
  const rows = [['Prices in MAD', 'Cash or TPE', 'Discounts', 'Refunds', 'Receipts'], ['Supplier orders', 'Pending payments', 'Low-stock levels', 'CSV & JSON', 'Bulk edits'], ['Cosmetics', 'Clothing', 'Electronics', 'Mini-markets', 'Instagram sellers']];
  return (
    <div className="absolute inset-x-0 top-[380px]">
      {rows.map((r, i) => (
        <Fade key={i} delay={0.4 + i * 0.2}>
          <div className="flex w-max whitespace-nowrap" style={{ animation: `marquee ${34 + i * 9}s linear infinite`, animationDirection: i % 2 ? 'reverse' : 'normal' }}>
            {[...r, ...r, ...r, ...r].map((w, k) => <span key={k} className={`display py-4 pr-16 text-[96px] ${(k + i) % 3 === 0 ? 'gold-text' : (k + i) % 3 === 1 ? 'text-white' : 'text-white/20'}`}>{w} <span className="text-brand">·</span></span>)}
          </div>
        </Fade>
      ))}
    </div>
  );
}

const CLAIMS = [
  ['Everything agrees.', 'One sale moves your stock, your drawer and your history together.', OneSale],
  ['Bad connection? No double sale.', 'If a payment reply gets lost, retry it safely. It is recorded once.', Once],
  ['Made for your counter.', 'Built around how a small shop really trades.', Counter],
] as const;

export default function Different({ step }: SlideProps) {
  const [title, sub, Visual] = CLAIMS[step];
  return (
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div key={step} className="absolute inset-0" exit={{ opacity: 0, scale: 0.92, filter: 'blur(12px)' }} transition={{ duration: 0.4 }}>
          <div className="absolute inset-x-0 top-[100px] text-center">
            <div className="eyebrow">Why you’ll remember it · {step + 1} of 3</div>
            <h2 className="display mt-5 text-[88px]"><Reveal text={title} /></h2>
            <Fade delay={0.45}><div className="mt-3 text-[30px] font-light text-mist">{sub}</div></Fade>
          </div>
          <Visual />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

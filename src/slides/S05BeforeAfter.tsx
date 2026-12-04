import { animate, motion, useMotionValue, useMotionValueEvent } from 'motion/react';
import { MoveHorizontal } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useDeckApi, type SlideProps } from '../engine/context';
import { Fade, Reveal, Sample } from '../ui/kit';

const W = 1660, H = 640;

function UiCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="absolute right-[90px] top-[70px] w-[740px] rounded-[28px] bg-white p-11 text-slate-900 shadow-[0_40px_100px_rgba(40,30,140,.35)]">
      <div className="mb-6 text-[28px] font-bold">{title}</div>
      {children}
    </div>
  );
}
const Row = ({ k, v, tone = '' }: { k: ReactNode; v: ReactNode; tone?: string }) => (
  <div className="flex items-center justify-between border-b border-slate-100 py-5 text-[27px]"><span className="text-slate-500">{k}</span><span className={`tnum font-bold ${tone}`}>{v}</span></div>
);

const SCENES = [
  {
    name: 'Closing the day', headline: 'From counting twice to knowing once.',
    before: ['1845 … 1690 …', 'recount the coins', 'find the receipts', 'was Hajar’s paid?', 'give up. go home.'],
    after: (
      <UiCard title="Session closed">
        <Row k="Expected cash" v="1,845.00 MAD" /><Row k="Counted cash" v="1,845.00 MAD" /><Row k="Difference" v="0.00 MAD" tone="text-emerald-600" />
        <div className="mt-7 rounded-2xl bg-emerald-50 px-7 py-5 text-[24px] font-semibold text-emerald-700">✓ The drawer is reconciled. Lights off.</div>
      </UiCard>
    ),
  },
  {
    name: 'Running low', headline: 'From empty shelf to early warning.',
    before: ['“do we have gloves?”', 'go check the back', 'customer leaves', 'order… how many?', 'forgot to order'],
    after: (
      <UiCard title="Low Stock">
        {[['Rose Water Spray', 6, 10, '#fbbf24'], ['Kessa Glove', 3, 12, '#ef4444'], ['Aker Fassi Lip Tint', 0, 8, '#ef4444']].map(([n, q, m, c], i) => (
          <div key={n as string} className="py-4"><div className="flex justify-between text-[26px]"><span>{n}</span><span className="tnum text-slate-500">{q}/{m}</span></div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200"><motion.div className="h-full rounded-full" style={{ background: c as string }} initial={{ width: '100%' }} animate={{ width: `${((q as number) / (m as number)) * 100}%` }} transition={{ delay: 0.6 + i * 0.2, duration: 1.4 }} /></div></div>
        ))}
        <div className="mt-5 text-[22px] text-slate-500">You see it before your customer does.</div>
      </UiCard>
    ),
  },
  {
    name: 'Who sold what', headline: 'From “not me” to a clear history.',
    before: ['who sold the argan?', '“not me”', 'who gave a refund?', '“I don’t remember”', 'awkward silence'],
    after: (
      <UiCard title="Sales & Orders">
        {[['SB', 'Salma', 'Cash', '230', 'Paid'], ['AR', 'Anas', 'TPE', '95', 'Paid'], ['SB', 'Salma', 'Cash', '180', 'Paid'], ['AR', 'Anas', 'TPE', '415', 'Refunded']].map(([i, n, p, t, s], k) => (
          <div key={k} className="flex items-center gap-5 border-b border-slate-100 py-4 text-[25px]">
            <span className={`flex h-12 w-12 items-center justify-center rounded-full text-[18px] font-bold text-white ${i === 'SB' ? 'bg-violet-600' : 'bg-teal-600'}`}>{i}</span>
            <span className="w-[130px] font-semibold">{n}</span><span className="w-[80px] text-slate-500">{p}</span><span className="tnum ml-auto font-bold">{t} MAD</span>
            <span className={`w-[150px] rounded-full py-1 text-center text-[19px] font-semibold ${s === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>{s}</span>
          </div>
        ))}
      </UiCard>
    ),
  },
];

export default function BeforeAfter({ step }: SlideProps) {
  const { reduced } = useDeckApi();
  const scene = SCENES[step];
  const box = useRef<HTMLDivElement>(null);
  const split = useMotionValue(0.9);
  const [s, setS] = useState(0.9);
  const dragging = useRef(false);
  useMotionValueEvent(split, 'change', setS);

  useEffect(() => {
    if (reduced) { split.set(0.46); setS(0.46); return; }
    split.set(0.94);
    const c = animate(split, 0.055, { duration: 2, delay: 2.4, ease: [0.76, 0, 0.18, 1] });
    return () => c.stop();
  }, [step, reduced, split]);

  const drag = (x: number) => { const r = box.current!.getBoundingClientRect(); split.stop(); split.set(Math.min(0.96, Math.max(0.04, (x - r.left) / r.width))); };

  return (
    <div className="absolute inset-0">
      <div className="absolute left-[130px] top-[110px] w-[1660px]">
        <div className="flex gap-10">{SCENES.map((x, i) => <div key={x.name} className={`eyebrow transition-opacity duration-500 ${i === step ? '' : 'opacity-25'}`}>{x.name}</div>)}</div>
        <h2 key={step} className="display mt-6 text-[80px]"><Reveal text={scene.headline} /></h2>
      </div>

      <motion.div key={step} ref={box} className="absolute left-[130px] top-[330px] cursor-ew-resize touch-none select-none overflow-hidden rounded-[36px] border border-white/10"
        style={{ width: W, height: H }} initial={{ opacity: 0, y: 90, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); drag(e.clientX); }}
        onPointerMove={(e) => dragging.current && drag(e.clientX)} onPointerUp={() => (dragging.current = false)} data-noswipe>
        {/* after */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(120deg,#4f46e5,#763eeb 70%,#8b4cf0)' }}>
          <div className="absolute left-[190px] top-[250px] display text-[130px] text-white/95">After.</div>
          {scene.after}
        </div>
        {/* before */}
        <div className="absolute inset-0 bg-[#1b1a1f]" style={{ clipPath: `inset(0 ${(1 - s) * 100}% 0 0)` }}>
          <div className="absolute left-[80px] top-[60px] display text-[70px] text-white/30">Before.</div>
          {scene.before.map((t, i) => (
            <Fade key={t} delay={0.3 + i * 0.25} className="absolute" style={{ left: 120 + [0, 520, 180, 700, 380][i], top: 190 + i * 78 }}>
              <div className={`bob font-hand text-[58px] ${i === 4 ? 'text-alert' : 'text-paper/80'}`} style={{ rotate: `${[-4, 3, 2, -3, 1][i]}deg`, animationDelay: `${-i}s` }}>{t}</div>
            </Fade>
          ))}
        </div>
        <div className="absolute inset-y-0 w-[4px] -translate-x-1/2 bg-arrow shadow-[0_0_40px_8px_rgba(245,158,43,.55)]" style={{ left: `${s * 100}%` }}>
          <div className="absolute left-1/2 top-1/2 flex h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-arrow text-ink"><MoveHorizontal size={34} /></div>
        </div>
      </motion.div>
      <Sample>Drag the line · illustrative sample data</Sample>
    </div>
  );
}

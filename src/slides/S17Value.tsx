import { AnimatePresence, motion } from 'motion/react';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal, Sample, SpeakerTag } from '../ui/kit';

const VALUE = [
  ['The owner', 'Knows the numbers tonight, not next month.'],
  ['The cashier', 'A fast counter, and the right change.'],
  ['The manager', 'Low stock flagged early, suppliers on record.'],
  ['The accountant', 'Journal, VAT and statements, already there.'],
];
// the evening from slide 1, told again: the notebook said 1,845 because it missed a refund.
// In the app a cash refund lowers the session's expected cash (sales.service → caisse session).
const Z: [string, string, string?][] = [['Opening float', '500.00'], ['Cash sales', '+ 1,345.00'], ['Cash refund · ORD-1047 · Anas · 18:12', '− 155.00', 'refund'], ['Expected in the drawer', '1,690.00', 'total'], ['Counted', '1,690.00', 'total']];

export default function Value({ step }: SlideProps) {
  return (
    <div className="absolute inset-0">
      <SpeakerTag id="yahya" note="Product Owner · closing" />
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="a" className="absolute inset-0" exit={{ opacity: 0, x: -80, filter: 'blur(10px)' }} transition={{ duration: 0.45 }}>
            <div className="absolute left-[120px] top-[300px] w-[640px]">
              <Fade><div className="eyebrow">Customer value</div></Fade>
              <h2 className="display mt-6 text-[118px]"><Reveal text="What you" delay={0.2} /><br /><Reveal text="get back." delay={0.45} wordClass="gold-text" /></h2>
            </div>
            <div className="absolute left-[840px] top-[200px] w-[960px]">
              {VALUE.map(([who, what], i) => (
                <div key={who} className="relative py-10">
                  <motion.div className="absolute inset-x-0 top-0 h-px origin-left bg-white/15" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, ease: EASE, delay: 0.5 + i * 0.3 }} />
                  <Fade delay={0.6 + i * 0.3} y={20}>
                    <div className="text-[18px] font-bold uppercase tracking-[.3em] text-arrow">{who}</div>
                    <div className="mt-3 text-[46px] font-bold leading-tight tracking-tight">{what}</div>
                  </Fade>
                </div>
              ))}
            </div>
          </motion.div>
        )}
        {step === 1 && (
          <motion.div key="b" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="absolute left-[120px] top-[260px] w-[760px]">
              <Fade><div className="eyebrow">Remember</div></Fade>
              <h2 className="display mt-6 text-[92px]"><Reveal text="Where did" delay={0.2} /><br /><Reveal text="155 dirhams go?" delay={0.4} wordClass="text-alert" /></h2>
              <Fade delay={1.6}><p className="mt-8 text-[40px] font-semibold leading-[1.3]">A refund at 18:12, by Anas.<br /><span className="font-light text-mist">Recorded, so the count matches.</span></p></Fade>
            </div>
            <motion.div className="absolute left-[960px] top-[200px] w-[820px] rounded-[30px] bg-white p-11 text-slate-900 shadow-[0_60px_120px_-30px_rgba(80,72,228,.6)]"
              initial={{ opacity: 0, y: 80, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.4 }}>
              <div className="mb-3 flex items-center justify-between"><div className="text-[30px] font-bold">Close session</div><div className="text-[19px] text-slate-400">21:47</div></div>
              {Z.map(([k, v, kind], i) => (
                <motion.div key={k} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + i * 0.22, duration: 0.6, ease: EASE }}
                  className={`flex items-center justify-between border-b border-slate-100 py-4 text-[24px] ${kind === 'refund' ? '-mx-4 rounded-xl bg-amber-50 px-4 text-amber-800' : ''} ${kind === 'total' ? 'font-bold' : ''}`}>
                  <span className={kind === 'total' ? '' : 'text-slate-500'}>{k}</span><span className="tnum font-bold">{v} MAD</span>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.1, duration: 0.6, ease: EASE }} className="mt-6 flex items-center justify-between rounded-2xl bg-emerald-50 px-7 py-5 text-emerald-700">
                <span className="text-[26px] font-bold">✓ Difference</span><span className="tnum text-[46px] font-extrabold">0.00</span>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {step === 1 && <Sample>Illustrative: the evening from the opening, in SellerFlow</Sample>}
    </div>
  );
}

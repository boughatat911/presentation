import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { asset, PRODUCT } from '../config';
import { TEAM } from '../team';
import { useDeckApi, type SlideProps } from '../engine/context';
import { EASE, Fade, Reveal } from '../ui/kit';

// deterministic scatter, so the skyline looks the same every time
const rnd = (n: number) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
const LIGHTS = Array.from({ length: 150 }, (_, i) => ({ x: rnd(i + 1) * 1920, y: 640 + rnd(i + 301) * 420, s: 2 + rnd(i + 601) * 4, d: rnd(i + 901) * 3.6, c: i % 4 === 0 ? '#f59e2b' : '#a998fa' }));

export default function Closing({ step }: SlideProps) {
  const { restart } = useDeckApi();
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* a city of small shops, lighting up one by one */}
      <div className="absolute inset-0" aria-hidden>
        {LIGHTS.map((l, i) => <motion.span key={i} className="absolute rounded-full" style={{ left: l.x, top: l.y, width: l.s, height: l.s, background: l.c, boxShadow: `0 0 ${l.s * 4}px ${l.c}` }} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: step === 2 ? 0.55 : [0, 1, 0.65], scale: 1 }} transition={{ delay: l.d, duration: 1.6 }} />)}
      </div>
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="a" className="absolute inset-x-0 top-[210px] text-center" exit={{ opacity: 0, y: -80, filter: 'blur(14px)' }} transition={{ duration: 0.6 }}>
            <h2 className="display text-[124px]"><Reveal text="Every small shop" delay={0.4} stagger={0.12} /><br /><Reveal text="deserves to know" delay={0.9} stagger={0.12} /><br /><Reveal text="its own numbers." delay={1.4} stagger={0.12} wordClass="gold-text" /></h2>
          </motion.div>
        )}
        {step === 1 && (
          <motion.div key="b" className="absolute inset-x-0 top-[170px] text-center" exit={{ opacity: 0, scale: 0.9, filter: 'blur(14px)' }} transition={{ duration: 0.5 }}>
            <Fade><div className="eyebrow">Where we’re going</div></Fade>
            <h2 className="display mt-8 text-[92px]"><Reveal text="Today it keeps the record." delay={0.3} /><br /><Reveal text="Next, it explains it." delay={1.1} wordClass="flow-text" /></h2>
            <div className="mx-auto mt-14 flex w-max gap-6">
              {['An assistant that reads your own numbers', 'Split payments at the counter', 'An interface in Arabic'].map((t, i) => (
                <Fade key={t} delay={1.9 + i * 0.2} className="rounded-[22px] border border-white/12 bg-panel/80 px-8 py-6 text-[27px] font-semibold">{t}</Fade>
              ))}
            </div>
            <Fade delay={2.6}><div className="mt-8 text-[18px] font-bold uppercase tracking-[.3em] text-white/35">Roadmap · not built yet</div></Fade>
          </motion.div>
        )}
        {step === 2 && (
          <motion.div key="c" className="absolute inset-0 text-center">
            {/* the mark above is the stage's shared logo, flying back to centre */}
            <motion.img src={asset('assets/sellerflow-wordmark.png')} alt={PRODUCT.name} className="absolute left-[600px] top-[430px] w-[720px]" initial={{ clipPath: 'inset(0 50% 0 50%)' }} animate={{ clipPath: 'inset(0 0% 0 0%)' }} transition={{ duration: 1.2, ease: EASE, delay: 0.7 }} />
            <div className="display absolute inset-x-0 top-[600px] text-[104px]"><Reveal text={PRODUCT.tagline} delay={1.4} stagger={0.2} /></div>
            <Fade delay={2.6} className="absolute inset-x-0 top-[760px]">
              <div className="text-[34px] font-light text-mist">Open a session tomorrow morning. <span className="font-semibold text-white">Close it with proof.</span></div>
              <div className="mt-9 text-[19px] font-semibold tracking-[.12em] text-white/50">{TEAM.map((m) => m.name).join('  ·  ')}</div>
              <div className="mt-7 flex items-center justify-center gap-5">
                <span className="text-[24px] font-semibold text-white/85">Thank you.</span>
                <button onClick={restart} className="flex items-center gap-3 rounded-full border border-white/25 px-7 py-3 text-[18px] font-semibold text-white/80 hover:bg-white/10"><RotateCcw size={18} /> Restart the story</button>
              </div>
            </Fade>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

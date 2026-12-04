import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { asset, PRODUCT } from '../config';
import { useDeckApi, type SlideProps } from '../engine/context';
import { EASE, Fade, Reveal } from '../ui/kit';

// deterministic scatter, so the skyline looks the same every time
const rnd = (n: number) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
const LIGHTS = Array.from({ length: 150 }, (_, i) => ({ x: rnd(i + 1) * 1920, y: 640 + rnd(i + 301) * 420, s: 2 + rnd(i + 601) * 4, d: rnd(i + 901) * 3.6, c: i % 4 === 0 ? '#f59e2b' : '#a998fa' }));

export default function Vision({ step }: SlideProps) {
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
            <Fade delay={2}><p className="mx-auto mt-10 max-w-[1100px] text-[32px] font-light leading-[1.6] text-mist">Accounting views that run on your live sales, and an assistant that answers from your own business data.</p></Fade>
          </motion.div>
        )}
        {step === 2 && (
          <motion.div key="c" className="absolute inset-0 text-center">
            {/* the mark above is the stage's shared logo, flying back to centre */}
            <motion.img src={asset('assets/wordmark.png')} alt={PRODUCT.name} className="absolute left-[610px] top-[465px] w-[700px]" initial={{ clipPath: 'inset(0 50% 0 50%)' }} animate={{ clipPath: 'inset(0 0% 0 0%)' }} transition={{ duration: 1.2, ease: EASE, delay: 0.7 }} />
            <div className="display absolute inset-x-0 top-[650px] text-[112px]"><Reveal text={PRODUCT.tagline} delay={1.4} stagger={0.2} /></div>
            <Fade delay={2.8} className="absolute inset-x-0 top-[850px]"><div className="text-[30px] font-light text-mist">Thank you.</div>
              <button onClick={restart} className="mx-auto mt-8 flex items-center gap-3 rounded-full border border-white/25 px-8 py-3.5 text-[19px] font-semibold text-white/80 hover:bg-white/10"><RotateCcw size={20} /> Restart the story</button></Fade>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

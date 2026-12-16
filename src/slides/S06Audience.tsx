import { AnimatePresence, motion } from 'motion/react';
import type { SlideProps } from '../engine/context';
import { Avatar, EASE, Fade, Reveal } from '../ui/kit';
import { TEAM, type Member } from '../team';

const SHOPS = ['Cosmetics', 'Clothing', 'Electronics', 'Mini-markets', 'Instagram sellers'];

export default function Audience({ step }: SlideProps) {
  return (
    <div className="absolute inset-0">
      <motion.div className="absolute inset-0" animate={{ opacity: step ? 0.1 : 1, scale: step ? 0.94 : 1, filter: step ? 'blur(10px)' : 'blur(0px)' }} transition={{ duration: 1, ease: EASE }}>
        <div className="absolute left-[120px] top-[104px]">
          <Fade><div className="eyebrow">Who it is for</div></Fade>
          <h2 className="display mt-6 text-[96px]"><Reveal text="Built for the people" delay={0.2} /><br /><Reveal text="behind the counter." delay={0.5} wordClass="gold-text" /></h2>
        </div>

        <div className="absolute left-[120px] top-[440px] grid w-[1680px] grid-cols-4 gap-8">
          {TEAM.map((m: Member, i) => (
            <motion.div key={m.id} className="relative flex h-[370px] flex-col overflow-hidden rounded-[30px] border border-white/10 bg-panel/80 p-10"
              initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.9 + i * 0.14 }}>
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full" style={{ background: `radial-gradient(circle, ${m.tint[1]}66, transparent 70%)` }} />
              <div className="flex h-[68px] w-[68px] items-center justify-center rounded-2xl overflow-hidden" style={{ background: `linear-gradient(140deg,${m.tint[0]},${m.tint[1]})` }}>
                <Avatar m={m} size={68} />
              </div>
              <div className="mt-7 text-[40px] font-extrabold tracking-tight">{m.name}</div>
              <div className="mt-3 text-[26px] font-light leading-snug text-mist">{m.role}</div>
              <div className="mt-auto text-[16px] font-bold uppercase tracking-[.22em] text-arrow">{m.built.join(' · ')}</div>
            </motion.div>
          ))}
        </div>

        <Fade delay={1.8} className="absolute left-[120px] top-[880px] flex items-center gap-4">
          <span className="mr-3 text-[20px] font-semibold text-white/45">Any shop that sells from stock</span>
          {SHOPS.map((s) => <span key={s} className="rounded-full border border-white/15 px-6 py-2.5 text-[21px] font-semibold text-white/85">{s}</span>)}
        </Fade>
      </motion.div>

      <AnimatePresence>
        {step === 1 && (
          <motion.div key="vision" className="absolute inset-0 flex flex-col items-center justify-center text-center" exit={{ opacity: 0 }}>
            <Fade delay={0.2}><div className="eyebrow">Our vision</div></Fade>
            <h2 className="display mt-8 text-[110px]">
              <Reveal text="A shop where the counter," delay={0.4} /><br />
              <Reveal text="the shelf and the books" delay={0.8} /><br />
              <Reveal text="always agree." delay={1.2} wordClass="flow-text" />
            </h2>
            <Fade delay={2} className="mt-12 flex items-center gap-5 rounded-full border border-white/12 bg-white/[.04] px-10 py-5 text-[30px] font-light text-mist">
              <span className="font-semibold text-white">Our promise</span><span className="h-8 w-px bg-white/20" />Sell, stock, buy and keep the books in one place.
            </Fade>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

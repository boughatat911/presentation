import { motion } from 'motion/react';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal } from '../ui/kit';

const ASKS = [
  ['What did I sell today?', 'somewhere in the notebook'],
  ['Is my drawer right?', 'count it again'],
  ['What am I running out of?', 'go look at the shelf'],
  ['Am I actually making money?', 'ask me next month'],
];

export default function Missing({ step }: SlideProps) {
  return (
    <div className="absolute inset-0">
      <motion.div className="absolute inset-0" animate={{ opacity: step ? 0.07 : 1, scale: step ? 0.9 : 1, filter: step ? 'blur(8px)' : 'blur(0px)' }} transition={{ duration: 1, ease: EASE }}>
        <Fade className="absolute left-[130px] top-[110px]"><div className="eyebrow">Four simple questions</div></Fade>
        <div className="absolute inset-x-[130px] top-[210px]">
          {ASKS.map(([q, a], i) => (
            <div key={q} className="relative flex h-[188px] items-center justify-between">
              <motion.div className="absolute inset-x-0 top-0 h-px origin-left bg-white/15" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, ease: EASE, delay: 0.2 + i * 0.55 }} />
              <div className="display text-[84px]"><Reveal text={q} delay={0.35 + i * 0.55} stagger={0.05} /></div>
              <motion.div className="font-hand text-[46px] text-alert" initial={{ opacity: 0, x: 60, rotate: 0 }} animate={{ opacity: 1, x: 0, rotate: -3 }} transition={{ delay: 1.3 + i * 0.55, duration: 0.8, ease: EASE }}>{a}</motion.div>
            </div>
          ))}
        </div>
      </motion.div>

      {step === 1 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="display text-[100px] font-light text-white/55"><Reveal text="You don’t need more notes." delay={0.35} /></div>
          <div className="display mt-8 text-[118px]">
            <Reveal text="You need one place" delay={1.2} /><br />
            <Reveal text="where everything agrees." delay={1.55} wordClass="gold-text" />
          </div>
        </div>
      )}
    </div>
  );
}

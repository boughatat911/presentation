import { AnimatePresence, motion } from 'motion/react';
import type { SlideProps } from '../engine/context';
import { Count, EASE, Fade, Reveal, useSequence } from '../ui/kit';

export default function Opening({ step }: SlideProps) {
  const [tick] = useSequence(3, 1100, 0, 900);
  return (
    <div className="absolute inset-0">
      {/* the shutter coming down */}
      <motion.div className="absolute inset-x-0 top-0 h-full origin-top"
        style={{ background: 'repeating-linear-gradient(180deg, rgba(255,255,255,.035) 0 3px, transparent 3px 46px)' }}
        initial={{ scaleY: 0 }} animate={{ scaleY: 1, opacity: step === 2 ? 0.3 : 1 }} transition={{ duration: 2.4, ease: [0.7, 0, 0.2, 1] }} />

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="a" className="absolute inset-0 flex flex-col items-center justify-center"
            exit={{ opacity: 0, scale: 1.15, filter: 'blur(14px)' }} transition={{ duration: 0.6 }}>
            <Fade delay={0.3}><div className="tnum text-[250px] font-thin leading-none tracking-[-0.04em]">21<span className="blink text-arrow">:</span>4{7 + Math.min(tick, 1)}</div></Fade>
            <div className="mt-6 text-[52px] font-light text-mist">
              <Reveal text="The last customer just left." delay={1.1} />
            </div>
            <Fade delay={2.3}><div className="mt-3 text-[52px] font-semibold">Now comes the part you dread.</div></Fade>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="b" className="absolute inset-0" exit={{ opacity: 0, transition: { duration: 0.35 } }}>
            <div className="absolute left-[170px] top-[250px]">
              <Fade><div className="eyebrow">The notebook says</div></Fade>
              <div className="display text-[250px]"><Count to={1845} duration={1.4} /></div>
              <div className="mt-9 text-[34px] text-mist">MAD should be in the drawer</div>
            </div>
            <motion.div className="absolute left-[960px] top-[180px] h-[720px] w-px bg-white/20" initial={{ scaleY: 0, rotate: 16 }} animate={{ scaleY: 1, rotate: 16 }} transition={{ duration: 1, ease: EASE, delay: 0.5 }} />
            <div className="absolute bottom-[200px] right-[170px] text-right">
              <Fade delay={1.2}><div className="eyebrow !text-alert">The drawer says</div></Fade>
              <Fade delay={1.2}><div className="display text-[250px] text-alert"><Count from={1845} to={1690} duration={1.6} delay={1.5} /></div></Fade>
              <Fade delay={1.4}><div className="mt-9 text-[34px] text-mist">You counted it. Twice.</div></Fade>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="c" className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <h1 className="display text-[196px]">
              <Reveal text="Where did" delay={0.1} stagger={0.12} /><br />
              <motion.span className="inline-block text-alert" initial={{ scale: 2.6, opacity: 0, filter: 'blur(30px)' }} animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 1, ease: EASE, delay: 0.5 }}>155 dirhams</motion.span>
              <br /><Reveal text="go?" delay={1.2} />
            </h1>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute bottom-[46px] right-[60px] text-[15px] text-white/30">An illustrative closing time</div>
    </div>
  );
}

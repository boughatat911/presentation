import { AnimatePresence, motion } from 'motion/react';
import { asset } from '../config';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal, Sample } from '../ui/kit';

const STEPS = [
  { shot: 'landing', title: 'The front door.', text: 'One landing page. The shop starts here.' },
  { shot: 'signup', title: 'Sign up in seconds.', text: 'An email, a password, and you are in.' },
];

const W = 1340, VH = (W * 900) / 1440;

export default function LandingSignup({ step }: SlideProps) {
  const s = STEPS[step];
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Fade className="absolute left-[120px] top-[70px]"><div className="eyebrow">From landing to sign-up</div></Fade>

      <motion.div className="absolute left-[280px] top-[160px]" style={{ perspective: 2200 }}>
        <motion.div initial={{ rotateX: 30, y: 320, scale: 0.75, opacity: 0 }} animate={{ rotateX: 0, y: 0, scale: 1, opacity: 1 }} transition={{ duration: 1.5, ease: EASE }}
          className="overflow-hidden rounded-[22px] border border-white/15 bg-[#10142a] shadow-[0_80px_160px_-20px_rgba(80,72,228,.55)]" style={{ width: W }}>
          <div className="flex h-[48px] items-center gap-3 px-6">
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}
            <div className="mx-auto w-[380px] rounded-lg bg-white/5 py-1.5 text-center text-[15px] text-white/50">sellerflow{step === 1 ? '/signup' : ''}</div><span className="w-[60px]" />
          </div>
          <div className="relative overflow-hidden bg-night" style={{ height: VH }}>
            <AnimatePresence initial={false}>
              <motion.img key={s.shot} src={asset(`shots/${s.shot}.png`)} alt={`${s.title} ${s.text}`} className="absolute inset-0 h-full w-full object-cover object-top"
                initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} exit={{ opacity: 0.99, transition: { duration: 0.9 } }} transition={{ duration: 0.85, ease: [0.76, 0, 0.18, 1] }} />
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div key={step} className="absolute bottom-[80px] left-[120px] max-w-[900px] rounded-[26px] border border-white/10 bg-ink/92 px-12 py-8 shadow-2xl"
          initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} transition={{ duration: 0.55, ease: EASE, delay: 0.35 }}>
          <div className="display text-[60px]"><Reveal text={s.title} /></div>
          <Fade delay={0.65} y={10}><div className="mt-2 text-[28px] text-mist">{s.text}</div></Fade>
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-[46px] left-[120px] flex gap-3">
        {STEPS.map((_, i) => <motion.div key={i} className="h-1.5 rounded-full" animate={{ width: i === step ? 64 : 28, backgroundColor: i <= step ? '#f59e2b' : 'rgba(255,255,255,.15)' }} transition={{ duration: 0.6, ease: EASE }} />)}
      </div>
      <Sample>Real interface</Sample>
    </div>
  );
}

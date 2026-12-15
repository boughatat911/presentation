import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { asset, DEMO_URL } from '../config';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal, SpeakerTag } from '../ui/kit';

export default function Demo(_: SlideProps) {
  const [live, setLive] = useState<boolean | null>(null);
  useEffect(() => {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 3500);
    // opaque request: we only care whether something answers
    fetch(DEMO_URL, { mode: 'no-cors', signal: ctl.signal, cache: 'no-store' }).then(() => setLive(true)).catch(() => setLive(false)).finally(() => clearTimeout(timer));
    return () => { clearTimeout(timer); ctl.abort(); };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div className="absolute inset-0" initial={{ clipPath: 'circle(0px at 960px 540px)' }} animate={{ clipPath: 'circle(1200px at 960px 540px)' }} transition={{ duration: 1.8, ease: [0.76, 0, 0.18, 1], delay: 0.2 }}>
        <motion.img src={asset('shots/dashboard.png')} alt="" className="absolute inset-0 h-full w-full object-cover" initial={{ scale: 1.5 }} animate={{ scale: 1.08 }} transition={{ duration: 5, ease: EASE }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(11,14,26,.96) 28%, rgba(28,22,90,.9) 62%, rgba(11,14,26,.94))' }} />
      </motion.div>
      <SpeakerTag id="naoufal" note="Live, in the real app" delay={1} />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <Fade delay={0.9}><div className="eyebrow">Enough talking</div></Fade>
        <h2 className="display mt-6 text-[170px]"><Reveal text="See it live." delay={1.1} stagger={0.14} /></h2>
        <Fade delay={1.7}><p className="mt-6 text-[32px] font-light text-mist">Open a session&ensp;→&ensp;ring up a sale&ensp;→&ensp;refund it&ensp;→&ensp;close the day.</p></Fade>
        <Fade delay={2.1} className="relative mt-14">
          <span className="absolute inset-0 animate-ping rounded-full bg-brand/40 [animation-duration:2.4s]" />
          <motion.a whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }} href={DEMO_URL} target="_blank" rel="noreferrer" className="relative flex items-center gap-4 rounded-full px-16 py-8 text-[36px] font-bold text-white shadow-[0_30px_80px_rgba(80,72,228,.7)]" style={{ background: 'linear-gradient(100deg,#5546e5,#763eeb)' }}>
            Launch SellerFlow <ArrowUpRight size={40} />
          </motion.a>
        </Fade>
        <Fade delay={2.5}>
          <div className="mt-9 flex items-center gap-3 text-[19px] text-white/55">
            <span className={`h-3 w-3 rounded-full ${live ? 'bg-money shadow-[0_0_14px_#3fd934]' : live === false ? 'bg-alert' : 'bg-white/30'}`} />
            {live === null ? 'Checking' : live ? 'Online at' : 'Not confirmed yet: start the app (make up) and open it once at'} {DEMO_URL}
          </div>
        </Fade>
      </div>
    </div>
  );
}

import { motion } from 'motion/react';
import { siDocker, siNestjs, siNextdotjs, siPostgresql, siReact, siTailwindcss, siTypescript } from 'simple-icons';
import { asset } from '../config';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal } from '../ui/kit';

const LOGOS = [siNextdotjs, siReact, siTypescript, siTailwindcss, siNestjs, siPostgresql, siDocker];
const COLORS: Record<string, string> = { 'Next.js': '#ffffff', NestJS: '#ea4a68', PostgreSQL: '#6d94d6' };

export default function Tech(_: SlideProps) {
  return (
    <div className="absolute inset-0">
      <div className="absolute left-[120px] top-[330px] w-[640px]">
        <Fade><div className="eyebrow">Behind the experience</div></Fade>
        <h2 className="display mt-6 text-[92px]"><Reveal text="Serious tools." delay={0.2} /><br /><Reveal text="Quiet confidence." delay={0.5} wordClass="flow-text" /></h2>
        <Fade delay={1}><p className="mt-7 text-[29px] font-light leading-[1.5] text-mist">A modern web app, a structured server, a proper database, and AI models served by Groq. Packaged in containers.</p></Fade>
      </div>
      <div className="absolute left-[1330px] top-[540px] scale-[1.1]">
        {[420, 270].map((r, ring) => (
          <motion.div key={r} className="absolute rounded-full border border-white/10" style={{ width: r * 2, height: r * 2, left: -r, top: -r }} initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.3, ease: EASE, delay: ring * 0.15 }}>
            <div className="absolute inset-0" style={{ animation: `spin-slow ${ring ? 46 : 70}s linear infinite ${ring ? 'reverse' : ''}` }}>
              {LOGOS.slice(ring ? 0 : 3, ring ? 3 : 7).map((l, i, all) => {
                const a = (i / all.length) * Math.PI * 2 + ring;
                return (
                  <div key={l.title} className="absolute h-0 w-0" style={{ left: r + Math.cos(a) * r, top: r + Math.sin(a) * r }}>
                    <div className="absolute -left-[65px] -top-[58px] flex w-[130px] flex-col items-center" style={{ animation: `spin-slow ${ring ? 46 : 70}s linear infinite ${ring ? '' : 'reverse'}` }}>
                      <div className="flex h-[92px] w-[92px] items-center justify-center rounded-full border border-white/15 bg-panel">
                        <svg viewBox="0 0 24 24" width={44} height={44} fill={COLORS[l.title] ?? `#${l.hex}`} aria-hidden><path d={l.path} /></svg>
                      </div>
                      <div className="mt-2 text-[17px] font-semibold text-white/70">{l.title}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
        <motion.img src={asset('assets/mark.png')} alt="" className="absolute -left-[125px] -top-[70px] w-[240px]" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.5 }} />
      </div>
    </div>
  );
}

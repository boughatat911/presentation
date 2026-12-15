import { motion } from 'motion/react';
import type { SlideProps } from '../engine/context';
import { TEAM } from '../team';
import { Avatar, Count, EASE, Fade, Reveal } from '../ui/kit';

// from git and GitHub (checked 15 Dec 2026): first commit 23 Sep, last merge 12 Dec,
// pull requests 83 opened / 73 merged, every member merged into main
const FACTS: [number, string][] = [[5, 'builders'], [11, 'weeks'], [83, 'pull requests'], [73, 'merged into the product']];

export default function Team({ step }: SlideProps) {
  return (
    <div className="absolute inset-0">
      <div className="absolute left-[120px] top-[96px]">
        <Fade><div className="eyebrow">The team</div></Fade>
        <h2 className="display mt-5 text-[88px]"><Reveal text="Five builders." delay={0.2} /> <Reveal text="One product." delay={0.5} wordClass="gold-text" /></h2>
      </div>

      <motion.div className="absolute left-[120px] grid w-[1680px] grid-cols-5 gap-6" initial={false}
        animate={{ top: step ? 300 : 330 }} transition={{ duration: 1, ease: EASE }}>
        {TEAM.map((m, i) => (
          <motion.div key={m.id} className="relative overflow-hidden rounded-[30px] border border-white/10 bg-panel/85 px-7 pb-9 pt-9"
            initial={{ opacity: 0, y: 90, rotateX: 25 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.7 + i * 0.12 }}>
            <div className="absolute inset-x-0 top-0 h-[5px]" style={{ background: `linear-gradient(90deg, ${m.tint[0]}, ${m.tint[1]})` }} />
            <Avatar m={m} size={84} />
            <div className="mt-6 whitespace-nowrap text-[26px] font-extrabold leading-tight tracking-tight">{m.name}</div>
            <div className="mt-2 text-[17px] font-bold uppercase tracking-[.22em] text-lilac">{m.role}</div>
            <div className="my-5 h-px bg-white/10" />
            <div className="text-[15px] font-bold uppercase tracking-[.26em] text-arrow">Built</div>
            {m.built.map((b) => <div key={b} className="mt-3 text-[20px] leading-snug text-white/85">{b}</div>)}
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="absolute left-[120px] top-[860px] flex w-[1680px] items-end justify-between rounded-[28px] border border-white/10 bg-white/[.03] px-14 py-7"
        initial={false} animate={{ opacity: step ? 1 : 0, y: step ? 0 : 40 }} transition={{ duration: 0.9, ease: EASE }}>
        {FACTS.map(([n, label]) => (
          <div key={label} className="flex items-baseline gap-4">
            <span className="display text-[72px] text-white">{step ? <Count to={n} duration={1.4} /> : 0}</span>
            <span className="text-[24px] font-light text-mist">{label}</span>
          </div>
        ))}
        <div className="text-right text-[18px] leading-relaxed text-white/45">Every member<br />shipped into main</div>
      </motion.div>
    </div>
  );
}

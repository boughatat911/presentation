import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { siDocker, siNestjs, siNextdotjs, siOwasp, siPostgresql, siReact, siTypeorm, siTypescript, siVault, type SimpleIcon } from 'simple-icons';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal } from '../ui/kit';

// stack from the README "Technical Stack" table; each benefit points at what the code does
const CARDS: { logos: (SimpleIcon | 'ai')[]; area: string; name: string; why: string }[] = [
  { logos: [siNextdotjs, siReact], area: 'Screens', name: 'Next.js · React', why: 'Quick, clear pages on desktop, tablet and phone, in three languages.' },
  { logos: [siNestjs, siTypescript], area: 'Business rules', name: 'NestJS · TypeScript', why: 'Caisse, sales, stock and books are separate modules, each guarded by permissions.' },
  { logos: [siPostgresql, siTypeorm], area: 'Shop data', name: 'PostgreSQL · TypeORM', why: 'Transactions and row locks: a sale is saved whole, and the last unit is never sold twice.' },
  { logos: [siDocker], area: 'Packaging', name: 'Docker Compose', why: 'The whole stack starts with one command, the same way on every machine.' },
  { logos: [siVault, siOwasp], area: 'Protection', name: 'Vault · ModSecurity', why: 'Secrets stay out of the code, and OWASP firewall rules screen every request.' },
  { logos: ['ai'], area: 'Assistant', name: 'Groq', why: 'Fast AI answers that stream in as they are written, plus photo tagging.' },
];
// brand colours that would vanish on the dark stage are lightened
const FILL: Record<string, string> = { 'Next.js': '#ffffff', OWASP: '#ffffff', NestJS: '#ea4a68', PostgreSQL: '#6d94d6', TypeORM: '#ff5a4f', Vault: '#ffec6e' };

export default function Stack(_: SlideProps) {
  return (
    <div className="absolute inset-0">
      <div className="absolute left-[120px] top-[110px]">
        <Fade><div className="eyebrow">The technology</div></Fade>
        <h2 className="display mt-5 text-[84px]"><Reveal text="Proven tools." delay={0.2} /> <Reveal text="Practical reasons." delay={0.45} wordClass="flow-text" /></h2>
      </div>

      <div className="absolute left-[120px] top-[330px] grid w-[1680px] grid-cols-3 gap-7">
        {CARDS.map(({ logos, area, name, why }, i) => (
          <motion.div key={name} className="group relative h-[300px] overflow-hidden rounded-[30px] border border-white/10 bg-panel/85 p-10"
            initial={{ opacity: 0, y: 60, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.7 + i * 0.12 }}>
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                {logos.map((l) => (
                  <span key={l === 'ai' ? 'ai' : l.title} className="flex h-[62px] w-[62px] items-center justify-center rounded-2xl border border-white/12 bg-white/[.04]">
                    {l === 'ai' ? <Sparkles size={30} className="text-lilac" /> : <svg viewBox="0 0 24 24" width={32} height={32} fill={FILL[l.title] ?? `#${l.hex}`} aria-label={l.title}><path d={l.path} /></svg>}
                  </span>
                ))}
              </div>
              <span className="text-[15px] font-bold uppercase tracking-[.26em] text-arrow">{area}</span>
            </div>
            <div className="mt-7 text-[34px] font-extrabold tracking-tight">{name}</div>
            <div className="mt-3 text-[23px] font-light leading-snug text-mist">{why}</div>
          </motion.div>
        ))}
      </div>
      <Fade delay={2} className="absolute bottom-[46px] right-[60px] text-[15px] tracking-wide text-white/35">Technology marks: simple-icons</Fade>
    </div>
  );
}

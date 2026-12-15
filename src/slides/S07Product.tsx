import { motion } from 'motion/react';
import { BarChart3, CalendarDays, Languages, Moon, ShieldCheck, Sparkles, Sun, Sunrise, Truck } from 'lucide-react';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal, SpeakerTag } from '../ui/kit';

// what the app really does, in the order a shop lives it (modules under frontend/src/app/(protected))
const RHYTHM = [
  { when: 'Every morning', Icon: Sunrise, title: 'Open the caisse', items: ['Count the float', 'Start a session'] },
  { when: 'All day', Icon: Sun, title: 'Sell and refund', items: ['Cash or card terminal', 'Stock updates itself'] },
  { when: 'Every week', Icon: Truck, title: 'Restock', items: ['Supplier orders', 'Pending or paid'] },
  { when: 'Every month', Icon: CalendarDays, title: 'Keep the books', items: ['Expenses and VAT', 'CPC and Bilan'] },
];
const AROUND = [
  { Icon: ShieldCheck, t: 'Team and permissions', s: 'Each role sees only its part' },
  { Icon: BarChart3, t: 'Dashboard', s: 'The day at a glance' },
  { Icon: Sparkles, t: 'AI assistant', s: 'Questions and photos' },
  { Icon: Languages, t: 'EN · FR · ES', s: 'Three interface languages' },
];
const X0 = 120, COL = 420;

export default function Product({ step }: SlideProps) {
  return (
    <div className="absolute inset-0">
      <SpeakerTag id="oussama" />
      <div className="absolute left-[120px] top-[130px]">
        <Fade><div className="eyebrow">What SellerFlow does</div></Fade>
        <h2 className="display mt-5 text-[84px]"><Reveal text="One product." delay={0.2} /><br /><Reveal text="The whole rhythm of a shop." delay={0.45} wordClass="flow-text" /></h2>
      </div>

      {/* the day line: sunrise to month end */}
      <svg className="absolute left-0 top-0 h-[1080px] w-[1920px]" viewBox="0 0 1920 1080" aria-hidden>
        <defs><linearGradient id="day" x1="0" x2="1"><stop offset="0" stopColor="#f59e2b" /><stop offset=".5" stopColor="#a998fa" /><stop offset="1" stopColor="#5048e4" /></linearGradient></defs>
        <motion.path d={`M ${X0 + 40} 470 L ${X0 + COL * 3 + 360} 470`} stroke="url(#day)" strokeWidth={4} strokeLinecap="round" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease: EASE, delay: 0.6 }} />
      </svg>
      <motion.div className="absolute top-[452px]" style={{ left: X0 + COL * 3 + 372 }} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.3 }}><Moon size={36} className="text-lilac" /></motion.div>

      {RHYTHM.map(({ when, Icon, title, items }, i) => (
        <motion.div key={when} className="absolute top-[440px] w-[380px]" style={{ left: X0 + i * COL }}
          initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.8 + i * 0.25 }}>
          <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full border-4 border-[#0b0d1a]" style={{ background: 'linear-gradient(140deg,#5546e5,#763eeb)' }}><Icon size={28} /></div>
          <div className="mt-7 text-[18px] font-bold uppercase tracking-[.28em] text-arrow">{when}</div>
          <div className="mt-2 text-[46px] font-extrabold tracking-tight">{title}</div>
          {items.map((t) => <div key={t} className="mt-2 text-[26px] font-light text-mist">{t}</div>)}
        </motion.div>
      ))}

      <motion.div className="absolute left-[120px] top-[790px] w-[1680px]" initial={false} animate={{ opacity: step ? 1 : 0, y: step ? 0 : 40 }} transition={{ duration: 0.9, ease: EASE }}>
        <div className="mb-5 text-[18px] font-bold uppercase tracking-[.3em] text-lilac">And around it</div>
        <div className="grid grid-cols-4 gap-6">
          {AROUND.map(({ Icon, t, s }, i) => (
            <motion.div key={t} className="flex items-center gap-5 rounded-[24px] border border-white/10 bg-panel/80 px-7 py-6"
              initial={false} animate={{ opacity: step ? 1 : 0, y: step ? 0 : 30 }} transition={{ duration: 0.7, ease: EASE, delay: step ? 0.15 + i * 0.12 : 0 }}>
              <Icon size={34} className="shrink-0 text-lilac" />
              <div><div className="text-[24px] font-bold leading-tight">{t}</div><div className="mt-1 text-[19px] text-white/55">{s}</div></div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

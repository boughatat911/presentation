import { AnimatePresence, motion } from 'motion/react';
import { asset } from '../config';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal, Sample, SpeakerTag } from '../ui/kit';

const COPY = [
  { title: 'Know your numbers.', sub: 'Revenue, gross profit and sales. The owner’s day in one place.' },
  { title: 'See the trend.', sub: 'Revenue and profit over time. Choose a chart style or export the numbers.' },
  { title: 'Restock before it runs out.', sub: 'Low Stock compares each product’s quantity with its minimum level.' },
  { title: 'Follow the activity.', sub: 'Recent Activity shows who did what, and when, with a link to the full history.' },
  { title: 'Keep expenses in view.', sub: 'Total, paid and unpaid expenses, with a breakdown by category.' },
];

const SHOTS = ['dashboard', 'dashboard', 'dashboard-stock', 'dashboard-activity', 'dashboard-expenses'];

export default function Dashboard({ step }: SlideProps) {
  return (
    <div className="absolute inset-0">
      <SpeakerTag id="soufiane" note="Built the dashboard and analytics" />
      <AnimatePresence mode="wait">
        <motion.div key={step} className="absolute left-[120px] top-[300px] w-[600px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}>
          <Fade><div className="eyebrow">Dashboard · {step + 1} of {COPY.length}</div></Fade>
          <h2 className="display mt-6 text-[84px]"><Reveal text={COPY[step].title} delay={0.15} /></h2>
          <Fade delay={0.5}><p className="mt-7 text-[32px] font-light leading-[1.4] text-mist">{COPY[step].sub}</p></Fade>
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-[110px] left-[120px] flex gap-3">
        {COPY.map((_, i) => <motion.div key={i} className="h-1.5 rounded-full" animate={{ width: i === step ? 64 : 28, backgroundColor: i <= step ? '#f59e2b' : 'rgba(255,255,255,.15)' }} transition={{ duration: 0.6, ease: EASE }} />)}
      </div>
      <motion.div className="absolute left-[790px] top-[185px] w-[1010px] overflow-hidden rounded-[30px] border border-white/15 bg-white shadow-[0_60px_120px_-30px_rgba(80,72,228,.6)]"
        initial={{ opacity: 0, y: 120, rotateX: 18 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1, ease: EASE }} style={{ transformPerspective: 1800 }}>
        <div className="flex h-[52px] items-center gap-3 bg-[#10142a] px-6">
          {['#ff5f57', '#febc2e', '#28c840'].map(color => <span key={color} className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />)}
          <div className="mx-auto text-[17px] text-white/60">sellerflow/dashboard</div><span className="w-12" />
        </div>
        <AnimatePresence mode="wait">
          <motion.img key={SHOTS[step]} src={asset(`shots/tour/${SHOTS[step]}.png`)} alt={`Original SellerFlow dashboard: ${COPY[step].sub}`} className="block h-[632px] w-full object-contain" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} />
        </AnimatePresence>
      </motion.div>
      <Sample>Original dashboard · real interface · sample data</Sample>
    </div>
  );
}

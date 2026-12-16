import { motion } from 'motion/react';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal } from '../ui/kit';

const ITEMS = [
  { title: 'Discord', body: 'Daily communication, discussions, updates and coordination — everything flows through one channel.' },
  { title: 'Manage Pull Requests', body: 'Our Discord bot notifies whenever a developer pushes code and opens a PR. Everyone can review and approve, except the developer who submitted it.' },
  { title: 'Communicate with APIs', body: 'Developers raise their needs whenever a new endpoint is required or an existing one needs to change.' },
  { title: 'Meetings', body: 'Two per week until recently. For the last 15 days we moved to daily meetings to keep the pace tight.' },
  { title: 'Sitting Together', body: 'The whole team works in the same place, so communication, collaboration and problem-solving happen face to face.' },
];

export default function TeamManagement(_: SlideProps) {
  return (
    <div className="absolute inset-0">
      <div className="absolute left-[120px] top-[96px]">
        <Fade><div className="eyebrow">How we work</div></Fade>
        <h2 className="display mt-5 text-[110px]"><Reveal text="How We Manage Team" delay={0.2} /></h2>
      </div>

      <motion.div className="absolute left-[120px] top-[420px] w-[1680px] flex flex-col gap-8"
        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
        {ITEMS.map(({ title, body }, i) => (
          <motion.div key={title} className="flex items-start gap-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.3 + i * 0.15 }}>
            <span className="shrink-0 text-[48px] font-extrabold text-arrow">{i + 1}</span>
            <div>
              <div className="text-[28px] font-bold text-white">{title}</div>
              <div className="mt-2 text-[20px] leading-snug text-white/70">{body}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

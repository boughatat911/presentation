import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { asset } from '../config';
import { useDeckApi, type SlideProps } from '../engine/context';
import { EASE, Fade, Sample, useSequence } from '../ui/kit';

// fx/fy: the point of the screenshot (0..1) the camera flies to; z: how close
const LANDING = { shot: 'landing', url: 'sellerflow', fx: 0.5, fy: 0.5, z: 1, title: 'Step inside.', text: 'One front door for the whole shop.' };
const TOUR = [
  { shot: 'tour/dashboard', url: 'sellerflow/dashboard', fx: 0.585, fy: 0.5, z: 1.22, title: 'Your day, at a glance.', text: 'Revenue, profit, expenses and low stock. Export the trends.' },
  { shot: 'tour/caisse', url: 'sellerflow/caisse', fx: 0.84, fy: 0.62, z: 1.75, title: 'The counter.', text: 'Build a sale, take payment, reconcile the drawer.' },
  { shot: 'tour/inventory', url: 'sellerflow/inventory', fx: 0.585, fy: 0.34, z: 1.22, title: 'The back room.', text: 'Track stock, import or export products, and edit in bulk.' },
  { shot: 'tour/purchases', url: 'sellerflow/purchases', fx: 0.585, fy: 0.42, z: 1.22, title: 'The suppliers.', text: 'Track purchases, payment status and your top suppliers.' },
];
const W = 1500, VH = (W * 900) / 1440;

export function Landing() {
  return <Experience step={0} landing />;
}

export default function Experience({ step, landing = false }: SlideProps & { landing?: boolean }) {
  const { reduced } = useDeckApi();
  const t = landing ? LANDING : TOUR[step];
  const [phase] = useSequence(2, 0, step, 1500);
  const z = phase ? t.z : 1;
  const clamp = (v: number, size: number) => Math.min(0, Math.max(size - size * z, size / 2 - v * size * z));
  const mx = useMotionValue(0), my = useMotionValue(0);
  const ry = useSpring(useTransform(mx, [-1, 1], [-4, 4])), rx = useSpring(useTransform(my, [-1, 1], [3, -3]));

  return (
    <div className="absolute inset-0" style={{ perspective: 2200 }} onMouseMove={(e) => { if (reduced) return; mx.set((e.clientX / innerWidth) * 2 - 1); my.set((e.clientY / innerHeight) * 2 - 1); }}>
      <motion.div className="absolute left-[210px] top-[56px]" style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>
        <motion.div initial={{ rotateX: 38, y: 420, scale: 0.7, opacity: 0 }} animate={{ rotateX: 0, y: 0, scale: 1, opacity: 1 }} transition={{ duration: 1.7, ease: EASE }}
          className="overflow-hidden rounded-[22px] border border-white/15 bg-[#10142a] shadow-[0_80px_160px_-20px_rgba(80,72,228,.55)]" style={{ width: W }}>
          <div className="flex h-[52px] items-center gap-3 px-6">
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => <span key={c} className="h-3.5 w-3.5 rounded-full" style={{ background: c }} />)}
            <div className="mx-auto w-[440px] rounded-lg bg-white/5 py-1.5 text-center text-[16px] text-white/50">{t.url}</div><span className="w-[70px]" />
          </div>
          <div className="relative overflow-hidden bg-night" style={{ height: VH }}>
            <motion.div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: VH }}
              animate={{ scale: z, x: clamp(t.fx, W), y: clamp(t.fy, VH) }} transition={{ duration: 1.8, ease: [0.72, 0, 0.18, 1] }}>
              <AnimatePresence initial={false}>
                <motion.img key={t.shot} src={asset(`shots/${t.shot}.png`)} alt={`${t.title} ${t.text}`} className="absolute inset-0 h-full w-full"
                  initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} exit={{ opacity: 0.99, transition: { duration: 0.9 } }} transition={{ duration: 0.85, ease: [0.76, 0, 0.18, 1] }} />
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div key={step} className={`absolute bottom-[60px] max-w-[1000px] rounded-[26px] border border-white/10 bg-ink/92 px-12 py-8 shadow-2xl ${!landing && step === 1 ? 'left-[80px]' : 'right-[80px]'}`}
          initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} transition={{ duration: 0.55, ease: EASE, delay: 0.35 }}>
          <div className="display text-[60px]">{t.title}</div>
          <Fade delay={0.65} y={10}><div className="mt-2 text-[28px] text-mist">{t.text}</div></Fade>
        </motion.div>
      </AnimatePresence>
      <Sample>Real interface · sample data</Sample>
    </div>
  );
}

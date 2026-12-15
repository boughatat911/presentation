import { motion } from 'motion/react';
import { asset } from '../config';
import type { Slide } from '../deck';
import { EASE } from '../ui/kit';

// "The flow line": one stroke that lives through the whole story. Tangled while the shop is
// in trouble, rising (like the arrow in the logo) once SellerFlow arrives. Every path has the
// same command structure so it can morph.
const P = (n: number[]) => `M ${n[0]} ${n[1]} C ${n[2]} ${n[3]} ${n[4]} ${n[5]} ${n[6]} ${n[7]} C ${n[8]} ${n[9]} ${n[10]} ${n[11]} ${n[12]} ${n[13]} C ${n[14]} ${n[15]} ${n[16]} ${n[17]} ${n[18]} ${n[19]}`;
type Line = { d: string; c: string; o: number };
const BASE: Line[] = [
  { d: P([-50, 900, 300, 880, 500, 940, 800, 900, 1100, 860, 1300, 930, 1500, 900, 1700, 870, 1850, 910, 1980, 890]), c: '#f59e2b', o: 0.35 },
  { d: P([-50, 760, 700, 80, 100, 100, 760, 700, 1500, 1200, 520, 60, 1200, 300, 2000, 700, 900, 1100, 1980, 180]), c: '#ff5d6c', o: 0.26 },
  { d: P([-50, 300, 900, 1150, 1250, -150, 820, 520, 300, 1000, 1850, 1150, 1380, 440, 900, -200, 1700, 1000, 1980, 760]), c: '#ff5d6c', o: 0.14 },
  { d: P([-50, 1040, 250, 1030, 450, 1010, 700, 990, 950, 970, 1150, 940, 1350, 880, 1600, 800, 1800, 640, 1980, 420]), c: '#f59e2b', o: 0.28 },
  { d: P([-50, 1060, 300, 1050, 500, 1070, 750, 1050, 1000, 1030, 1200, 1060, 1450, 1040, 1650, 1020, 1800, 980, 1980, 940]), c: '#f59e2b', o: 0.3 },
  { d: P([-50, 1075, 300, 1070, 500, 1078, 750, 1068, 1000, 1058, 1200, 1076, 1450, 1068, 1650, 1058, 1800, 1042, 1980, 1020]), c: '#7d74ff', o: 0.35 },
  { d: P([-50, 990, 350, 1080, 600, 940, 850, 1010, 1100, 1080, 1300, 960, 1500, 1000, 1700, 1040, 1850, 920, 1980, 880]), c: '#7d74ff', o: 0.25 },
  { d: P([-50, 960, 200, 960, 400, 960, 600, 960, 800, 960, 1000, 960, 1200, 960, 1400, 960, 1700, 960, 1980, 960]), c: '#f59e2b', o: 0 },
  { d: P([-50, 1000, 300, 940, 500, 1060, 780, 1000, 1050, 940, 1250, 1060, 1480, 980, 1700, 900, 1840, 960, 1980, 840]), c: '#a45cff', o: 0.22 },
  { d: P([-50, 540, 200, 540, 450, 900, 700, 800, 950, 700, 1100, 240, 1330, 540, 1550, 840, 1750, 300, 1980, 200]), c: '#7d74ff', o: 0.18 },
  { d: P([-50, 1040, 250, 1030, 450, 1010, 700, 990, 950, 970, 1150, 940, 1350, 880, 1600, 800, 1800, 640, 1980, 420]), c: '#a45cff', o: 0.2 },
  { d: P([-50, 1060, 250, 1050, 480, 1040, 720, 1010, 980, 975, 1180, 920, 1380, 820, 1620, 690, 1800, 500, 1980, 140]), c: '#f59e2b', o: 0.55 },
];
// calm lines for the slides added after the reveal
const EXTRA: Line[] = [
  { d: P([-50, 980, 300, 1000, 520, 940, 780, 960, 1040, 980, 1260, 920, 1480, 940, 1700, 960, 1850, 900, 1980, 860]), c: '#f59e2b', o: 0.28 },
  { d: P([-50, 1020, 280, 1010, 500, 990, 760, 1000, 1000, 1010, 1240, 980, 1460, 960, 1680, 940, 1840, 900, 1980, 880]), c: '#7d74ff', o: 0.3 },
  { d: P([-50, 1050, 300, 1060, 520, 1030, 760, 1045, 1000, 1060, 1240, 1035, 1460, 1020, 1680, 1000, 1840, 980, 1980, 960]), c: '#a45cff', o: 0.22 },
  { d: P([-50, 1045, 300, 1045, 500, 1040, 750, 1045, 1000, 1040, 1250, 1045, 1500, 1040, 1700, 1045, 1850, 1040, 1980, 1045]), c: '#7d74ff', o: 0.16 },
  { d: P([-50, 1062, 260, 1058, 480, 1052, 720, 1044, 980, 1034, 1180, 1020, 1380, 1000, 1620, 972, 1800, 940, 1980, 900]), c: '#f59e2b', o: 0.32 },
  { d: P([-50, 1055, 280, 1050, 520, 1056, 760, 1048, 1000, 1040, 1240, 1046, 1480, 1036, 1700, 1030, 1850, 1020, 1980, 1010]), c: '#ec4899', o: 0.24 },
];
// one line per slide; slides 1–4 keep the lines they always had
const LINES: Line[] = [
  BASE[0], BASE[1], BASE[2], BASE[3], // opening, problem, missing, reveal
  BASE[4], EXTRA[0], EXTRA[1],         // solution, audience, product
  BASE[5], BASE[7], EXTRA[2],          // experience, journey, team
  EXTRA[3], BASE[9], BASE[8],          // architecture, stack, trust
  BASE[6], EXTRA[5], BASE[10],        // features, employees, demo
  EXTRA[4], BASE[11],                  // value, closing
];

export function Backdrop({ slide, index, reduced }: { slide: Slide; index: number; reduced: boolean }) {
  const [base, a, b] = slide.bg;
  const line = LINES[index];
  const t = { duration: reduced ? 0 : 1.8, ease: EASE };
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div className="absolute inset-0" initial={false} animate={{ backgroundColor: base }} transition={t} />
      <motion.div className="absolute -left-[400px] -top-[500px] h-[1300px] w-[1300px] rounded-full" initial={false} animate={{ background: `radial-gradient(circle, ${a} 0%, rgba(0,0,0,0) 65%)`, x: (index % 3) * 420 }} transition={t} />
      <motion.div className="absolute -bottom-[600px] -right-[400px] h-[1400px] w-[1400px] rounded-full" initial={false} animate={{ background: `radial-gradient(circle, ${b} 0%, rgba(0,0,0,0) 65%)`, x: -(index % 4) * 300 }} transition={t} />
      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
        <motion.path fill="none" strokeWidth={4} strokeLinecap="round" initial={false} animate={{ d: line.d, stroke: line.c, opacity: line.o }} transition={t} />
      </svg>
      <div className="grain" />
    </div>
  );
}

export const LAST = LINES.length - 1;

/** The logo mark is a single element for the whole deck, so it travels instead of re-appearing. */
export function Mark({ index, step, reduced }: { index: number; step: number; reduced: boolean }) {
  // the app's own icon (SellerFlow logo A): 1302 × 1110, so height ≈ 0.85 × width
  const corner = { left: 1768, top: 34, width: 100, opacity: 0.95 };
  const pose =
    index < 3 ? { left: 860, top: 340, width: 200, opacity: 0 }
    : index === 3 ? { left: 735, top: 192, width: 450, opacity: 1 }
    : index === LAST ? (step === 2 ? { left: 820, top: 150, width: 280, opacity: 1 } : { left: 900, top: 60, width: 120, opacity: 0 })
    : corner;
  const landing = index === 3 && !reduced;
  return (
    <motion.img key={landing ? 'land' : 'mark'} src={asset('assets/sellerflow-icon.png')} alt="" className="pointer-events-none absolute z-30 max-w-none"
      initial={landing ? { left: 810, top: 262, width: 300, opacity: 0, filter: 'brightness(4) blur(24px)' } : false}
      animate={{ ...pose, filter: 'brightness(1) blur(0px)' }}
      transition={landing ? { duration: 1.3, ease: EASE, delay: 1.9 } : { duration: reduced ? 0 : 1.4, ease: EASE }} />
  );
}

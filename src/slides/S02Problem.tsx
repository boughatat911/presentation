import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import { useDeckApi, type SlideProps } from '../engine/context';
import { EASE, Fade } from '../ui/kit';

// camera: which point of the 1920×1080 desk sits in the middle, and how close
const SHOTS = [
  { x: 960, y: 540, s: 0.74, kicker: 'Sound familiar?', title: 'Your business lives in five places.', sub: 'And none of them talk to each other.' },
  { x: 700, y: 420, s: 1.5, kicker: 'The notebook', title: '“Did I write that sale down?”', sub: 'One busy hour, and the record has holes.' },
  { x: 1650, y: 520, s: 1.45, kicker: 'The chat', title: '“Is it still in stock?”', sub: 'You find out when the customer is already waiting.' },
  { x: 1110, y: 810, s: 1.22, kicker: 'The spreadsheet', title: '“Which version is the right one?”', sub: 'By month end, profit is a guess.' },
];

function Thing({ x, y, r, delay, focus, children, style }: { x: number; y: number; r: number; delay: number; focus: boolean; children: ReactNode; style?: CSSProperties }) {
  return (
    <motion.div className="absolute" style={{ left: x, top: y, ...style }}
      initial={{ opacity: 0, y: -260, rotate: r * 4, scale: 1.4 }}
      animate={{ opacity: focus ? 1 : 0.22, y: 0, rotate: r, scale: 1, filter: focus ? 'blur(0px)' : 'blur(5px)' }}
      transition={{ duration: 1, ease: EASE, delay, opacity: { duration: 0.6 }, filter: { duration: 0.6 } }}>
      {children}
    </motion.div>
  );
}

export default function Problem({ step }: SlideProps) {
  const { reduced } = useDeckApi();
  const shot = SHOTS[step];
  const mx = useMotionValue(0), my = useMotionValue(0);
  const px = useSpring(useTransform(mx, [-1, 1], [26, -26])), py = useSpring(useTransform(my, [-1, 1], [18, -18]));
  const f = (n: number) => step === 0 || step === n;

  return (
    <div className="absolute inset-0 overflow-hidden" onMouseMove={(e) => { if (reduced) return; mx.set((e.clientX / innerWidth) * 2 - 1); my.set((e.clientY / innerHeight) * 2 - 1); }}>
      <motion.div className="absolute inset-0" style={{ x: px, y: py }}>
        <motion.div className="absolute left-0 top-0 h-[1080px] w-[1920px] origin-top-left"
          animate={{ x: 960 - shot.x * shot.s + (step === 3 ? 380 : step ? 300 : 0), y: 540 - shot.y * shot.s - (step ? 120 : 150), scale: shot.s }}
          transition={{ duration: 1.5, ease: [0.76, 0, 0.18, 1] }}>

          <Thing x={400} y={150} r={-7} delay={0.15} focus={f(1)}>
            <div className="h-[540px] w-[560px] rounded-r-2xl bg-paper px-14 py-8 font-hand text-[40px] leading-[58px] text-[#2c2a4a] shadow-[0_50px_90px_rgba(0,0,0,.55)]"
              style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 57px, rgba(60,80,160,.22) 57px 58px)' }}>
              <div className="text-[52px] font-bold">Sales — Tuesday</div>
              <div>argan oil ×2 ........ 190</div>
              <div className="line-through decoration-[3px] opacity-60">black soap ....... 40</div>
              <div>black soap ×3? ... 120?</div>
              <div>Hajar — pays friday</div>
              <div className="text-[#b3263a]">rose water ×1 .... ??</div>
              <div>TOTAL ≈ 1 845</div>
              <div className="text-[#b3263a]">(check again)</div>
            </div>
          </Thing>

          <Thing x={1440} y={180} r={6} delay={0.35} focus={f(2)}>
            <div className="h-[660px] w-[370px] rounded-[54px] border-[10px] border-[#232842] bg-[#0f1322] p-6 shadow-[0_50px_90px_rgba(0,0,0,.6)]">
              <div className="mb-5 border-b border-white/10 pb-3 text-[20px] font-semibold text-white/70">Shop group · 3 people</div>
              {[['in', 'Is the rose water still in stock??', 1.2], ['out', 'I think so', 1.7], ['in', 'customer is waiting', 2.2], ['in', 'who sold the last one', 2.7], ['out', 'not me', 3.2], ['in', 'shelf is empty 😩', 3.7]].map(([side, text, d]) => (
                <motion.div key={text as string} initial={{ opacity: 0, scale: 0.6, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: step === 2 ? (d as number) - 0.6 : (d as number), type: 'spring', bounce: 0.4 }}
                  className={`mb-3 w-fit max-w-[84%] rounded-3xl px-5 py-3 text-[21px] ${side === 'out' ? 'ml-auto bg-[#2f7d5a]' : 'bg-[#262c47]'}`}>{text}</motion.div>
              ))}
            </div>
          </Thing>

          <Thing x={760} y={650} r={3} delay={0.55} focus={f(3)}>
            <div className="w-[700px] overflow-hidden rounded-xl bg-white text-[19px] text-slate-700 shadow-[0_50px_90px_rgba(0,0,0,.55)]">
              <div className="bg-[#1f7246] px-5 py-3 font-semibold text-white">stock_FINAL_v3 (copy).xlsx</div>
              {[['Product', 'Qty', 'Cost', 'Profit'], ['Argan Oil', '34?', '45', '#REF!'], ['Black Soap', '52', '—', '#VALUE!'], ['Ghassoul', '??', '15', '820?'], ['Rose Water', '6 / 0', '22', '#REF!']].map((row, i) => (
                <div key={i} className={`grid grid-cols-4 border-b border-slate-200 ${i === 0 ? 'bg-slate-100 font-bold' : ''}`}>
                  {row.map((c) => <div key={c} className={`border-r border-slate-200 px-5 py-3 ${/[#?]/.test(c) ? 'bg-red-50 font-semibold text-red-600' : ''}`}>{c}</div>)}
                </div>
              ))}
            </div>
          </Thing>

          <Thing x={110} y={600} r={9} delay={0.75} focus={step === 0}>
            <div className="w-[250px] bg-[#fdfdfb] px-6 py-7 font-mono text-[18px] leading-8 text-slate-600 shadow-2xl">
              <div className="text-center font-bold">SUPPLIER</div>
              <div>Argan ×40</div><div>.......5 400</div><div className="mt-2 font-bold text-red-600">UNPAID?</div><div>- - - - - - - -</div><div className="text-[14px]">(faded ink)</div>
            </div>
          </Thing>

          <Thing x={1110} y={70} r={-5} delay={0.9} focus={step === 0}>
            <div className="h-[230px] w-[240px] bg-[#ffd95e] p-6 font-hand text-[38px] leading-[42px] text-[#4a3a00] shadow-2xl">Order more gloves!!<br />(told Anas?)</div>
          </Thing>
        </motion.div>
      </motion.div>

      <div className="absolute inset-y-0 left-0 w-[1000px] bg-gradient-to-r from-ink via-ink/70 to-transparent" style={{ opacity: step ? 1 : 0 }} />
      <div className="absolute inset-x-0 bottom-0 h-[430px] bg-gradient-to-t from-ink via-ink/85 to-transparent" />

      <AnimatePresence mode="wait">
        <motion.div key={step} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.3 }}
          className={`absolute ${step ? 'left-[120px] top-[330px] w-[660px]' : 'inset-x-0 bottom-[76px] text-center'}`}>
          <Fade delay={step ? 0.5 : 1.2}><div className="eyebrow !text-alert">{shot.kicker}</div></Fade>
          <Fade delay={step ? 0.65 : 1.35}><h2 className={`display mt-4 ${step ? 'text-[96px]' : 'text-[88px]'}`}>{shot.title}</h2></Fade>
          <Fade delay={step ? 0.9 : 1.7}><p className="mt-5 text-[34px] font-light text-mist">{shot.sub}</p></Fade>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

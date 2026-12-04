import { motion } from 'motion/react';
import { FileUp, Mail } from 'lucide-react';
import type { ReactNode } from 'react';
import { asset } from '../config';
import type { SlideProps } from '../engine/context';
import { Count, EASE, Fade, Reveal, Sample, useSequence } from '../ui/kit';

const GAP = 900, Y = [630, 600, 650, 610, 640, 590];
const card = 'h-[380px] w-[620px] overflow-hidden rounded-[26px] bg-white text-slate-900 shadow-[0_50px_100px_-20px_rgba(80,72,228,.55)]';
const Field = ({ label, value, delay }: { label: string; value: string; delay: number }) => (
  <div className="mb-4"><div className="text-[16px] font-semibold text-slate-500">{label}</div>
    <div className="mt-1 rounded-xl border border-slate-200 px-4 py-3 text-[21px]"><motion.span className="inline-block overflow-hidden whitespace-nowrap align-bottom" initial={{ width: 0 }} animate={{ width: 'auto' }} transition={{ duration: 0.9, delay }}>{value}</motion.span></div></div>
);

function Station({ i, active }: { i: number; active: boolean }) {
  const [p] = useSequence(4, 600, active, 800);
  const on = active ? p : 0;
  const bodies: ReactNode[] = [
    <img src={asset('shots/signup.png')} alt="SellerFlow sign-up screen" className="h-full w-full object-cover object-left-top" />,
    <div className="p-9"><div className="mb-5 text-[26px] font-bold">Create your business</div>{active && <><Field label="Organization name" value="Salma’s Argan House" delay={0.8} /><Field label="City" value="Marrakech" delay={1.7} /></>}</div>,
    <div className="p-9"><div className="flex items-center gap-3 text-[26px] font-bold"><FileUp className="text-indigo-600" /> products.csv</div>
      {['Argan Oil 100ml', 'Black Soap', 'Ghassoul Clay', 'Rose Water Spray'].map((n, k) => <motion.div key={n} animate={{ opacity: on > k * 0.7 ? 1 : 0, x: on > k * 0.7 ? 0 : -40 }} transition={{ delay: k * 0.12 }} className="flex justify-between border-b border-slate-100 py-3.5 text-[20px]"><span>{n}</span><span className="text-emerald-600">✓ ready</span></motion.div>)}
      <div className="mt-4 text-[17px] text-slate-500">Preview first. Nothing is saved until you confirm.</div></div>,
    <div className="p-9"><div className="text-[26px] font-bold">Invite your team</div>
      {[['anas@example.test', 'Cashier'], ['imane@example.test', 'Manager'], ['mehdi@example.test', 'Accountant']].map(([e, r], k) => <motion.div key={e} animate={{ opacity: on > k ? 1 : 0.15, scale: on > k ? 1 : 0.94 }} className="mt-5 flex items-center gap-4 rounded-2xl border border-slate-200 px-5 py-4 text-[20px]"><Mail className="text-indigo-600" size={22} />{e}<span className="ml-auto rounded-lg bg-indigo-50 px-3 py-1 text-[17px] font-bold text-indigo-600">{r}</span></motion.div>)}</div>,
    <div className="p-9"><div className="text-[26px] font-bold">Open the caisse</div><div className="mt-6 text-[19px] text-slate-500">Opening balance</div><div className="text-[78px] font-extrabold"><Count to={active ? 500 : 0} delay={0.7} decimals={2} /> <span className="text-[26px] text-slate-400">MAD</span></div>
      <motion.div animate={{ backgroundColor: on >= 3 ? '#059669' : '#4f46e5' }} className="mt-8 rounded-xl py-5 text-center text-[24px] font-bold text-white">{on >= 3 ? '✓ Ready for sales' : 'Open session'}</motion.div></div>,
    <div className="flex h-full flex-col items-center justify-center bg-emerald-600 text-white"><motion.div animate={{ scale: on >= 1 ? 1 : 0, rotate: on >= 1 ? 0 : -120 }} transition={{ type: 'spring' }} className="text-[110px] leading-none">✓</motion.div><div className="mt-4 text-[40px] font-bold">Day closed</div><div className="mt-2 text-[24px] opacity-85">Difference 0.00 MAD</div></div>,
  ];
  return <div className={card}>{bodies[i]}</div>;
}

const STOPS = [
  ['Sign up', 'Salma has a shop and ten spare minutes.'],
  ['Name the business', 'Her shop gets its own private workspace.'],
  ['Bring the catalog', 'She imports a CSV or JSON file, and checks it first.'],
  ['Invite the team', 'Her team joins by email invitation, each with a role.'],
  ['Open the drawer', 'Count the float. Start selling.'],
  ['Go home on time', 'The numbers agree. So she can leave.'],
];

export default function Journey({ step }: SlideProps) {
  const path = `M -600 760 C -300 760, -250 ${Y[0]}, 0 ${Y[0]} ` + Y.slice(1).map((y, i) => { const x = (i + 1) * GAP; return `C ${x - GAP / 2} ${Y[i]}, ${x - GAP / 2} ${y}, ${x} ${y}`; }).join(' ') + ` C ${5 * GAP + 400} ${Y[5]}, ${5 * GAP + 500} 300, ${5 * GAP + 960} 180`;
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Fade className="absolute left-[120px] top-[70px]"><div className="eyebrow">Meet Salma <span className="text-white/35">· an example shop owner</span></div></Fade>
      <div key={step} className="absolute left-[120px] top-[125px]">
        <h2 className="display text-[86px]"><Reveal text={STOPS[step][0]} delay={0.2} /></h2>
        <Fade delay={0.55}><div className="mt-3 text-[30px] font-light text-mist">{STOPS[step][1]}</div></Fade>
      </div>

      <motion.div className="absolute left-[960px] top-0" animate={{ x: -step * GAP }} transition={{ duration: 1.5, ease: [0.76, 0, 0.18, 1] }}>
        <svg className="absolute left-0 top-[330px] overflow-visible" width="1" height="1" aria-hidden>
          <path d={path} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth={5} />
          <motion.path d={path} fill="none" stroke="#f59e2b" strokeWidth={7} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 14px rgba(245,158,43,.8))' }}
            initial={{ pathLength: 0 }} animate={{ pathLength: (step + 0.75) / 6.5 }} transition={{ duration: 1.7, ease: EASE }} />
        </svg>
        {STOPS.map(([name], i) => (
          <motion.div key={name} className="absolute" style={{ left: i * GAP - 310, top: Y[i] - 180 }}
            animate={{ scale: i === step ? 1.32 : 0.74, opacity: i === step ? 1 : 0.28, rotate: i === step ? 0 : i < step ? -4 : 4, y: i === step ? 0 : 60 }} transition={{ duration: 1.2, ease: EASE }}>
            <Station i={i} active={i === step} />
          </motion.div>
        ))}
      </motion.div>
      <div className="absolute bottom-[50px] left-[120px] flex gap-3">{STOPS.map(([n], i) => <div key={n} className={`h-1.5 rounded-full transition-all duration-700 ${i <= step ? 'w-16 bg-arrow' : 'w-8 bg-white/15'}`} />)}</div>
      <Sample />
    </div>
  );
}

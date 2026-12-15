import { AnimatePresence, motion } from 'motion/react';
import { Database, DatabaseBackup, KeyRound, LayoutDashboard, Monitor, Server, ShieldCheck, type LucideIcon } from 'lucide-react';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal, SpeakerTag } from '../ui/kit';

// From docker-compose.yml + docker-compose.security.yml and waf/config: the browser reaches one
// HTTPS gateway (Nginx + ModSecurity) on 8443; /api goes to NestJS, everything else to Next.js.
type Node = { id: string; x: number; y: number; Icon: LucideIcon; title: string; tech: string; why: string; accent?: boolean };
const W = 320, H = 136;
const NODES: Node[] = [
  { id: 'shop', x: 210, y: 620, Icon: Monitor, title: 'Your shop', tech: 'Any modern browser', why: 'Desktop, tablet or phone' },
  { id: 'gate', x: 585, y: 620, Icon: ShieldCheck, title: 'Secure gateway', tech: 'HTTPS · Nginx · ModSecurity', why: 'Stops attacks at the door', accent: true },
  { id: 'web', x: 955, y: 450, Icon: LayoutDashboard, title: 'Web app', tech: 'Next.js · React', why: 'Clear screens in EN · FR · ES' },
  { id: 'api', x: 955, y: 770, Icon: Server, title: 'Business rules', tech: 'NestJS · TypeScript', why: 'Checks your role every time', accent: true },
  { id: 'vault', x: 1340, y: 450, Icon: KeyRound, title: 'Secrets', tech: 'HashiCorp Vault', why: 'Keys never live in the code' },
  { id: 'db', x: 1340, y: 770, Icon: Database, title: 'Shop data', tech: 'PostgreSQL · TypeORM', why: 'A sale is saved whole, or not at all', accent: true },
  { id: 'backup', x: 1700, y: 770, Icon: DatabaseBackup, title: 'Backups', tech: 'Automatic, nightly at 02:00', why: 'Kept for seven days' },
];
const at = (id: string) => NODES.find((n) => n.id === id)!;
const [shop, gate, web, api, vault, db, backup] = ['shop', 'gate', 'web', 'api', 'vault', 'db', 'backup'].map(at);
const R = (n: Node) => n.x + W / 2, L = (n: Node) => n.x - W / 2;
const EDGES = [
  `M ${R(shop)} ${shop.y} L ${L(gate)} ${gate.y}`,
  `M ${R(gate)} ${gate.y - 20} C ${R(gate) + 40} ${gate.y - 20}, ${L(web) - 40} ${web.y}, ${L(web)} ${web.y}`,
  `M ${R(gate)} ${gate.y + 20} C ${R(gate) + 40} ${gate.y + 20}, ${L(api) - 40} ${api.y}, ${L(api)} ${api.y}`,
  `M ${R(api)} ${api.y} L ${L(db)} ${db.y}`,
  `M ${R(db)} ${db.y} L ${L(backup)} ${backup.y}`,
  `M ${L(vault)} ${vault.y + 30} C ${L(vault) - 60} ${vault.y + 120}, ${api.x + 80} ${api.y - 160}, ${api.x + 60} ${api.y - H / 2}`,
  `M ${api.x} ${api.y + H / 2} L ${api.x} 908`,
];
// the trip a sale takes: shop → gateway → rules → data
const TRIP = `M ${R(shop)} ${shop.y} L ${R(gate)} ${gate.y + 20} C ${R(gate) + 40} ${gate.y + 20}, ${L(api) - 40} ${api.y}, ${L(api)} ${api.y} L ${L(db)} ${db.y}`;
const SERVICES = ['Groq AI', 'Google sign-in', 'Email', 'Cloudinary'];

export default function Architecture({ step }: SlideProps) {
  return (
    <div className="absolute inset-0">
      <SpeakerTag id="soufiane" />
      <div className="absolute left-[120px] top-[130px]">
        <Fade><div className="eyebrow">How it works</div></Fade>
        <h2 className="display mt-5 text-[76px]"><Reveal text="Simple at the counter." delay={0.2} /> <Reveal text="Solid underneath." delay={0.5} wordClass="flow-text" /></h2>
      </div>

      {/* one Docker Compose stack: everything but the browser */}
      <motion.div className="absolute rounded-[34px] border-2 border-dashed border-white/12" style={{ left: 395, top: 330, width: 1495, height: 690 }}
        initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: EASE, delay: 0.5 }}>
        <div className="absolute left-8 top-5 text-[17px] font-bold uppercase tracking-[.24em] text-white/40">Docker Compose · the whole stack starts with one command</div>
      </motion.div>

      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
        {EDGES.map((d, i) => <motion.path key={i} d={d} fill="none" stroke="#7d74ff" strokeOpacity={0.55} strokeWidth={3} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: EASE, delay: 0.9 + i * 0.12 }} />)}
        {step === 1 && <motion.path d={TRIP} fill="none" stroke="#f59e2b" strokeWidth={5} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 10px rgba(245,158,43,.8))' }} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: EASE, delay: 0.3 }} />}
        <motion.circle r={8} fill="#f59e2b" style={{ offsetPath: `path("${TRIP}")` }} initial={{ offsetDistance: '0%', opacity: 0 }} animate={{ offsetDistance: '100%', opacity: [0, 1, 1, 0] }} transition={{ delay: 2, duration: 2.2, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }} />
      </svg>

      {NODES.map(({ id, x, y, Icon, title, tech, why, accent }, i) => (
        <motion.div key={id} className={`absolute flex items-center gap-5 rounded-[24px] border px-6 ${accent && step ? 'border-arrow/60 bg-[#1d1a2e]' : 'border-white/12 bg-panel'}`}
          style={{ left: x - W / 2, top: y - H / 2, width: W, height: H }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.6 + i * 0.1 }}>
          <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-2xl" style={{ background: id === 'shop' ? 'rgba(255,255,255,.08)' : 'linear-gradient(140deg,#5546e5,#763eeb)' }}><Icon size={28} /></div>
          <div className="min-w-0">
            <div className="text-[24px] font-bold leading-tight">{title}</div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={step} className={`mt-1 text-[17px] leading-snug ${step ? 'text-arrow' : 'text-white/55'}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, delay: step ? i * 0.08 : 0 }}>
                {step ? why : tech}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      ))}

      <Fade delay={1.8} className="absolute left-[595px] top-[912px] flex w-[720px] justify-center gap-3">
        {SERVICES.map((s) => <span key={s} className="rounded-full border border-white/15 bg-ink/80 px-5 py-2 text-[18px] font-semibold text-white/75">{s}</span>)}
      </Fade>
      <Fade delay={2} className="absolute left-[595px] top-[970px] w-[720px] text-center text-[16px] text-white/40">Trusted services: AI answers, sign-in, invitations and resets, profile pictures</Fade>
    </div>
  );
}

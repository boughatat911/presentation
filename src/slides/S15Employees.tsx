import { AnimatePresence, motion } from 'motion/react';
import { Check, Lock, Mail, Plus, Send, UserRound, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDeckApi, type SlideProps } from '../engine/context';
import { EASE, Fade, Reveal, Sample, SpeakerTag, useSequence } from '../ui/kit';

// A replica of the app's real flow (frontend/src/components/employee/InviteEmployeeModal.tsx,
// backend/src/employee/employee.service.ts): email + role → an "invitation for workspace" email
// whose link is valid 48 hours → the invitee sets name and password → joins with that role.
const ROLES = ['Manager', 'Cashier', 'Accountant'] as const;
const TARGET = 'mehdi@example.test';
const TEAM = [
  { name: 'Salma Benali', role: 'Admin', email: 'salma@example.test', online: true },
  { name: 'Anas Raji', role: 'Cashier', email: 'anas@example.test', online: true },
  { name: 'Imane Tazi', role: 'Manager', email: 'imane@example.test', online: false },
];
const COPY = [
  { title: 'Invite in seconds.', sub: 'An email address and a role. SellerFlow sends the invitation.' },
  { title: 'One link, valid for 48 hours.', sub: 'They choose their own name and password. No shared logins.' },
  { title: 'In the team, in their role.', sub: 'They appear with their role and online status, and the activity feed records it.' },
];
const valid = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const nameFor = (e: string) => e === TARGET ? 'Mehdi Lahlou'
  : e.split('@')[0].split(/[._-]/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ') || 'New member';

const card = 'rounded-[30px] bg-white text-slate-900 shadow-[0_60px_120px_-30px_rgba(80,72,228,.6)]';

export default function Employees({ step }: SlideProps) {
  const { reduced } = useDeckApi();
  // step 0 autoplay: open the modal, type, pick a role, send
  const [phase] = useSequence(5, 900, 0, 1100);
  // steps 1 and 2 play their own short sequences
  const [beat] = useSequence(6, 650, step, 700);
  const [touched, setTouched] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (touched || phase < 2) return;
    if (reduced || phase > 2) { setEmail(TARGET); return; }
    let i = 0;
    const t = setInterval(() => { i += 1; setEmail(TARGET.slice(0, i)); if (i >= TARGET.length) clearInterval(t); }, 42);
    return () => clearInterval(t);
  }, [phase, touched, reduced]);
  useEffect(() => { if (!touched && phase >= 3) setRole('Accountant'); }, [phase, touched]);
  useEffect(() => { if (!touched && phase >= 4) setSent(true); }, [phase, touched]);

  // jumping straight to a later step still tells a complete story
  const isSent = sent || step >= 1;
  const who = isSent && valid(email) ? email : TARGET;
  const whoRole = isSent && role ? role : 'Accountant';
  const modalOpen = step === 0 && !isSent && (phase >= 1 || touched);
  const joined = step === 2;

  const take = () => { if (!touched) setTouched(true); };
  const send = () => {
    take();
    if (!valid(email)) return setError('Enter a valid email address.');
    if (!role) return setError('Select a role.');
    setError(''); setSent(true);
  };
  const reset = () => { take(); setSent(false); setEmail(''); setRole(''); setError(''); };

  return (
    <div className="absolute inset-0">
      <SpeakerTag id="ayoub" note="Built employee management" />

      <AnimatePresence mode="wait">
        <motion.div key={step} className="absolute left-[120px] top-[300px] w-[600px]" exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}>
          <Fade><div className="eyebrow">Employees · {step + 1} of 3</div></Fade>
          <h2 className="display mt-6 text-[84px]"><Reveal text={COPY[step].title} delay={0.15} /></h2>
          <Fade delay={0.5}><p className="mt-7 text-[32px] font-light leading-[1.4] text-mist">{COPY[step].sub}</p></Fade>
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-[110px] left-[120px] flex gap-3">
        {COPY.map((_, i) => <motion.div key={i} className="h-1.5 rounded-full" animate={{ width: i === step ? 64 : 28, backgroundColor: i <= step ? '#f59e2b' : 'rgba(255,255,255,.15)' }} transition={{ duration: 0.6, ease: EASE }} />)}
      </div>

      {/* the Employees page */}
      <motion.div className={`${card} absolute left-[790px] top-[150px] h-[760px] w-[1010px] overflow-hidden`}
        initial={{ opacity: 0, y: 120, rotateX: 18 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, x: step === 1 ? -90 : 0, scale: step === 1 ? 0.9 : 1, filter: step === 1 ? 'brightness(.55) blur(2px)' : 'brightness(1) blur(0px)' }}
        transition={{ duration: 1, ease: EASE }} style={{ transformPerspective: 1800 }}>
        <div className="flex items-start justify-between px-12 pt-11">
          <div><div className="text-[40px] font-extrabold tracking-tight">Employees</div><div className="mt-1 text-[20px] text-slate-500">Manage your team, and what each person can access.</div></div>
          <motion.button whileTap={{ scale: 0.94 }} onClick={() => { take(); setSent(false); setError(''); }} animate={phase === 1 && !touched ? { scale: [1, 0.92, 1] } : {}}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-[20px] font-bold text-white"><Plus size={22} /> Invite employee</motion.button>
        </div>

        <div className="mx-12 mt-9 overflow-hidden rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between px-7 py-5"><span className="text-[22px] font-bold">Team</span><span className="tnum text-[18px] text-slate-400">{TEAM.length + (joined ? 1 : 0)} members</span></div>
          <div className="grid grid-cols-[1.25fr_0.8fr_1.4fr_0.8fr] bg-slate-50 px-7 py-3.5 text-[16px] font-bold uppercase tracking-wider text-slate-400"><span>Employee</span><span>Role</span><span>Email</span><span>Status</span></div>
          {TEAM.map((m) => <Row key={m.email} {...m} />)}
          <AnimatePresence>
            {joined && (
              <motion.div key="new" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}>
                <motion.div initial={{ backgroundColor: '#eef2ff' }} animate={{ backgroundColor: '#ffffff' }} transition={{ delay: 2.4, duration: 1.4 }}>
                  <Row name={nameFor(who)} role={whoRole} email={who} online={beat >= 3} fresh />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* activity feed line: the backend writes "<name> accepted invitation and joined as <role>" */}
        <AnimatePresence>
          {joined && beat >= 4 && (
            <motion.div key="act" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }}
              className="absolute inset-x-12 bottom-10 flex items-center gap-5 rounded-2xl bg-slate-900 px-7 py-5 text-white">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500"><Check size={26} strokeWidth={3} /></span>
              <div><div className="text-[15px] font-bold uppercase tracking-[.2em] text-white/50">Recent activity</div><div className="mt-0.5 text-[21px]">{nameFor(who)} accepted invitation and joined as {whoRole.toLowerCase()}</div></div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* toast after sending */}
        <AnimatePresence>
          {step === 0 && isSent && (
            <motion.div key="toast" initial={{ opacity: 0, y: 50, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30 }} transition={{ duration: 0.6, ease: EASE }}
              className="absolute inset-x-12 bottom-10 flex items-center gap-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-7 py-5 text-emerald-800">
              <motion.span initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', delay: 0.2 }} className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white"><Check size={26} strokeWidth={3} /></motion.span>
              <div className="min-w-0 flex-1"><div className="text-[22px] font-bold">Invitation sent!</div><div className="truncate text-[19px]">Invitation successfully sent to {who}!</div></div>
              <button onClick={reset} className="rounded-xl border border-emerald-300 px-5 py-2.5 text-[18px] font-semibold">Invite another</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* the invite modal */}
        <AnimatePresence>
          {modalOpen && (
            <motion.div key="modal" className="absolute inset-0 flex items-center justify-center bg-slate-900/45" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.4, delay: 0.15 } }}>
              <motion.div className="w-[640px] rounded-[26px] bg-white p-10 shadow-2xl" initial={{ y: 60, scale: 0.92, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ y: -40, scale: 0.9, opacity: 0, transition: { duration: 0.45, ease: EASE } }} transition={{ type: 'spring', bounce: 0.28, duration: 0.7 }}>
                <div className="flex items-start justify-between">
                  <div><div className="text-[30px] font-bold">Invite employee</div><div className="mt-1 text-[19px] text-slate-500">Send an invitation to join your SellerFlow workspace.</div></div>
                  <X className="text-slate-400" size={26} />
                </div>
                <label htmlFor="invite-email" className="mt-8 block text-[18px] font-semibold text-slate-600">Email address</label>
                <div className="mt-2 flex items-center gap-3 rounded-xl border-2 border-indigo-200 px-5 py-3.5 focus-within:border-indigo-500">
                  <Mail size={22} className="text-indigo-500" />
                  <input id="invite-email" data-noswipe type="email" value={email} placeholder="employee@example.com" autoComplete="off" spellCheck={false}
                    onChange={(e) => { take(); setError(''); setEmail(e.target.value); }} onKeyDown={(e) => {
                      // typing stays in the field: the deck's shortcuts (Space, Enter, F, N…) listen on window
                      if (e.key === 'Escape') { e.currentTarget.blur(); return; }
                      e.nativeEvent.stopPropagation();
                      if (e.key === 'Enter') send();
                    }}
                    className="w-full bg-transparent text-[22px] outline-none placeholder:text-slate-300" />
                  {!touched && phase === 2 && <span className="blink -ml-3 h-7 w-[2px] bg-indigo-600" />}
                </div>
                <div className="mt-6 text-[18px] font-semibold text-slate-600">Role</div>
                <div className="mt-2 grid grid-cols-3 gap-3 rounded-2xl bg-slate-100 p-2">
                  {ROLES.map((r) => (
                    <button key={r} onClick={() => { take(); setError(''); setRole(r); }} className="relative py-3.5 text-[20px] font-bold">
                      {role === r && <motion.span layoutId="invite-role" className="absolute inset-0 rounded-xl bg-indigo-600" transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }} />}
                      <span className={`relative ${role === r ? 'text-white' : 'text-slate-500'}`}>{r}</span>
                    </button>
                  ))}
                </div>
                <AnimatePresence>{error && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-4 text-[18px] font-semibold text-red-600" role="alert">{error}</motion.div>}</AnimatePresence>
                <motion.button whileTap={{ scale: 0.96 }} onClick={send} animate={!touched && phase === 3 ? { scale: [1, 1.03, 1] } : {}} transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 py-4 text-[21px] font-bold text-white"><Send size={22} /> Send invitation</motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* step 1: the invitation travels to the employee's phone */}
      <AnimatePresence>
        {step === 1 && (
          <>
            <motion.div key="env" className="absolute z-10 flex h-[86px] w-[120px] items-center justify-center rounded-xl bg-arrow text-ink shadow-[0_0_60px_rgba(245,158,43,.7)]"
              initial={{ left: 980, top: 640, opacity: 0, rotate: -10, scale: 0.6 }}
              animate={{ left: [980, 1240, 1480], top: [640, 330, 380], opacity: [0, 1, 0], rotate: [-10, 8, 0], scale: [0.6, 1, 0.5] }}
              transition={{ duration: 1.3, ease: 'easeInOut', delay: 0.4 }}><Mail size={46} /></motion.div>
            <motion.div key="phone" className="absolute left-[1350px] top-[150px] h-[780px] w-[420px] rounded-[58px] border-[12px] border-[#232842] bg-[#f6f7fb] p-6 text-slate-900 shadow-[0_60px_120px_rgba(0,0,0,.6)]"
              initial={{ x: 380, opacity: 0, rotate: 8 }} animate={{ x: 0, opacity: 1, rotate: 0 }} exit={{ x: 300, opacity: 0, rotate: 6, transition: { duration: 0.5 } }} transition={{ duration: 1, ease: EASE }}>
              <div className="mx-auto mb-5 h-6 w-32 rounded-full bg-[#232842]" />
              <AnimatePresence mode="wait">
                {beat < 3 ? (
                  <motion.div key="inbox" exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35 }}>
                    <div className="px-2 text-[28px] font-bold">Inbox</div>
                    <motion.div initial={{ opacity: 0, y: -30, scale: 0.95 }} animate={{ opacity: beat >= 1 ? 1 : 0, y: beat >= 1 ? 0 : -30, scale: beat >= 2 ? 0.97 : 1 }}
                      className={`mt-4 rounded-2xl bg-white p-5 shadow-sm ${beat >= 2 ? 'ring-2 ring-indigo-400' : ''}`}>
                      <div className="flex items-center justify-between"><span className="text-[18px] font-bold">SellerFlow</span><span className="text-[14px] text-slate-400">now</span></div>
                      <div className="mt-1 text-[17px] font-semibold">invitation for workspace</div>
                      <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-[14px] font-bold text-amber-700">Link valid for 48 hours</div>
                    </motion.div>
                    {[0, 1, 2].map((i) => <div key={i} className="mt-3 h-[84px] rounded-2xl bg-white/60" />)}
                  </motion.div>
                ) : (
                  <motion.div key="accept" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE }} className="px-2">
                    <div className="text-[26px] font-bold leading-tight">Accept invitation</div>
                    <div className="mt-1 text-[15px] text-slate-500">{who} · {whoRole}</div>
                    <div className="mt-6 text-[15px] font-semibold text-slate-500">Full name</div>
                    <div className="mt-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-[19px]"><UserRound size={18} className="text-slate-400" />
                      <motion.span className="inline-block overflow-hidden whitespace-nowrap align-bottom" initial={{ width: 0 }} animate={{ width: 'auto' }} transition={{ duration: 0.8, delay: 0.2 }}>{nameFor(who)}</motion.span></div>
                    <div className="mt-4 text-[15px] font-semibold text-slate-500">Password</div>
                    <div className="mt-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-[19px] tracking-[.3em]"><Lock size={18} className="text-slate-400" />
                      <motion.span className="inline-block overflow-hidden whitespace-nowrap align-bottom" initial={{ width: 0 }} animate={{ width: 'auto' }} transition={{ duration: 0.6, delay: 1 }}>••••••••••</motion.span></div>
                    <motion.div animate={{ backgroundColor: beat >= 5 ? '#059669' : '#4f46e5' }} transition={{ duration: 0.4 }} className="mt-7 rounded-xl py-4 text-center text-[19px] font-bold text-white">
                      {beat >= 5 ? '✓ Invitation accepted' : 'Accept invitation'}
                    </motion.div>
                    {beat >= 5 && <Fade y={10}><div className="mt-3 text-center text-[15px] text-slate-500">Please sign in to your new workspace.</div></Fade>}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <Sample>{step === 0 ? 'Try it — type an email, pick a role · interactive replica' : 'Interactive replica of the real flow · sample data'}</Sample>
    </div>
  );
}

function Row({ name, role, email, online, fresh }: { name: string; role: string; email: string; online: boolean; fresh?: boolean }) {
  return (
    <div className="grid grid-cols-[1.25fr_0.8fr_1.4fr_0.8fr] items-center border-t border-slate-100 px-7 py-[18px] text-[20px]">
      <span className="flex items-center gap-3 font-semibold">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] font-bold text-white ${fresh ? 'bg-pink-600' : 'bg-indigo-500'}`}>{name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
        <span className="truncate">{name}</span>
      </span>
      <span><span className="rounded-lg bg-indigo-50 px-3 py-1 text-[17px] font-bold text-indigo-600">{role}</span></span>
      <span className="truncate pr-4 text-slate-500">{email}</span>
      <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1 text-[17px] font-semibold ${online ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
        <span className="relative flex h-2.5 w-2.5">
          {online && fresh && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400" />}
          <span className={`relative h-2.5 w-2.5 rounded-full ${online ? 'bg-emerald-500' : 'bg-slate-400'}`} />
        </span>
        {online ? 'Online' : 'Offline'}
      </span>
    </div>
  );
}

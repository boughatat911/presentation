import { motion } from 'motion/react';
import { Bell, GitPullRequest, MessageSquare, Users, Video, Calendar, ArrowRight } from 'lucide-react';
import type { SlideProps } from '../engine/context';
import { EASE, Fade, Reveal, SpeakerTag, useSequence } from '../ui/kit';

const WORKFLOW = [
  { Icon: GitPullRequest, label: 'Pull request opened', from: 'GitHub', color: '#5048e4' },
  { Icon: Bell, label: 'Notification sent', from: 'GitHub Actions', color: '#f59e2b' },
  { Icon: MessageSquare, label: 'Team notified', from: 'Discord', color: '#5865F2' },
];

const CHANNELS = [
  { name: '#pull-requests', desc: 'Automated PR notifications from GitHub Actions', icon: GitPullRequest, messages: ['PR #83 merged into main by boughatat', 'PR #82 opened by lboghdady: editing README'] },
  { name: '#general', desc: 'Team coordination and daily communication', icon: MessageSquare, messages: ['Stand-up at 10:00 — everyone ready?', 'Inventory module is done, moving to testing'] },
  { name: '#meetings', desc: 'Voice calls and screen-sharing for reviews', icon: Video, messages: ['Code review session starting in 15 min', 'Sprint review — everyone join the voice channel'] },
];

export default function Coordination({ step }: SlideProps) {
  const [phase] = useSequence(5, 800, step, 700);
  return (
    <div className="absolute inset-0">
      <SpeakerTag id="oussama" note="Project Manager" />

      <div className="absolute left-[120px] top-[130px]">
        <Fade><div className="eyebrow">How the team works together</div></Fade>
        <h2 className="display mt-5 text-[76px]">
          {step === 0
            ? <><Reveal text="Connected." delay={0.2} /> <Reveal text="Coordinated." delay={0.45} wordClass="flow-text" /></>
            : <><Reveal text="One channel." delay={0.2} /> <Reveal text="Every update." delay={0.45} wordClass="gold-text" /></>
          }
        </h2>
      </div>

      {step === 0 ? (
        <>
          <Fade delay={0.6} className="absolute left-[120px] top-[340px] w-[700px]">
            <p className="text-[30px] font-light leading-[1.5] text-mist">
              Five developers, eleven weeks, eighty-three pull requests. Discord keeps every change visible and every decision fast.
            </p>
          </Fade>

          <div className="absolute left-[120px] top-[520px] flex items-center gap-6">
            {WORKFLOW.map(({ Icon, label, from, color }, i) => (
              <motion.div key={label} className="flex items-center gap-6" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.9 + i * 0.3 }}>
                {i > 0 && <ArrowRight size={28} className="text-white/30" />}
                <div className="flex items-center gap-4 rounded-[20px] border border-white/12 bg-panel/85 px-6 py-5">
                  <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl" style={{ background: color }}><Icon size={26} className="text-white" /></div>
                  <div><div className="text-[22px] font-bold">{label}</div><div className="text-[16px] text-white/50">{from}</div></div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div className="absolute right-[120px] top-[300px] w-[520px] rounded-[28px] border border-white/12 bg-[#1e1f22] p-6"
            initial={{ opacity: 0, y: 80, rotateX: 15 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.5 }} style={{ transformPerspective: 1800 }}>
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: '#5865F2' }}>
                <MessageSquare size={20} className="text-white" />
              </div>
              <div className="text-[20px] font-bold text-white">SellerFlow Team</div>
              <div className="ml-auto flex items-center gap-2 text-[15px] text-white/40"><Users size={16} /> 5 online</div>
            </div>
            <div className="mt-4 space-y-2">
              {['#pull-requests', '#general', '#meetings'].map((ch, i) => (
                <motion.div key={ch} className="flex items-center gap-3 rounded-xl px-4 py-3 text-[18px] text-white/70 hover:bg-white/5"
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 + i * 0.15, duration: 0.5, ease: EASE }}>
                  <span className="text-white/40">#</span> {ch.slice(1)}
                  {i === 0 && <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[12px] font-bold text-white">3</span>}
                </motion.div>
              ))}
            </div>
            <div className="mt-4 border-t border-white/10 pt-4">
              <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-[18px] text-white/70">
                <Video size={18} className="text-emerald-400" />
                <span>Sprint review</span>
                <span className="ml-auto text-[14px] text-emerald-400">Live</span>
              </div>
            </div>
          </motion.div>

          <Fade delay={1.8} className="absolute left-[120px] top-[730px] flex gap-8">
            {[{ Icon: Calendar, n: 'Weekly sprints', d: 'Planned and tracked together' }, { Icon: Video, n: 'Code reviews', d: 'Screen-sharing in voice channels' }, { Icon: Bell, n: 'Instant PR alerts', d: 'GitHub Actions → Discord' }].map(({ Icon, n, d }, i) => (
              <div key={n} className="flex items-center gap-4 rounded-[18px] border border-white/10 bg-white/[.03] px-7 py-5">
                <Icon size={28} className="text-arrow" />
                <div><div className="text-[20px] font-bold">{n}</div><div className="text-[16px] text-white/50">{d}</div></div>
              </div>
            ))}
          </Fade>
        </>
      ) : (
        <>
          <div className="absolute left-[120px] top-[320px] right-[120px] grid grid-cols-3 gap-6">
            {CHANNELS.map(({ name, desc, icon: Icon, messages }, i) => (
              <motion.div key={name} className="rounded-[24px] border border-white/12 bg-[#1e1f22] p-7"
                initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.3 + i * 0.15 }}>
                <div className="flex items-center gap-3 text-[22px] font-bold text-white">
                  <Icon size={22} style={{ color: '#5865F2' }} /> {name}
                </div>
                <div className="mt-2 text-[16px] text-white/45">{desc}</div>
                <div className="mt-5 space-y-3">
                  {messages.map((msg, j) => (
                    <motion.div key={j} className="rounded-xl bg-white/5 px-5 py-3.5 text-[17px] text-white/75"
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: phase > j + 1 ? 1 : 0, x: phase > j + 1 ? 0 : -20 }} transition={{ duration: 0.5, ease: EASE }}>
                      {msg}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <Fade delay={1.2} className="absolute bottom-[100px] left-[120px] right-[120px] rounded-[22px] border border-white/10 bg-white/[.03] px-10 py-6">
            <div className="flex items-center justify-between">
              <div className="text-[22px] font-light text-mist">Every pull request triggers a Discord notification. Every decision is visible. Every meeting is one click away.</div>
              <div className="flex items-center gap-3 text-[18px] font-bold text-arrow">
                <GitPullRequest size={22} /> 83 PRs · 73 merged
              </div>
            </div>
          </Fade>
        </>
      )}
    </div>
  );
}

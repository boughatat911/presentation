import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { SLIDES, speakerAt } from '../deck';
import { member } from '../team';
import { DeckContext, useDeckApi } from './context';
import { Stage } from './Stage';
import type { Pos } from './useDeck';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const TOTAL = SLIDES.reduce((a, s) => a + s.seconds, 0);

export function Notes({ pos, size = 'text-[22px]' }: { pos: Pos; size?: string }) {
  return (
    <div className="space-y-4">
      {SLIDES[pos.slide].notes.map((n, i) => (
        <p key={i} ref={i === pos.step ? (el) => el?.scrollIntoView({ block: 'nearest' }) : undefined} className={`rounded-xl border-l-4 py-2 pl-4 leading-relaxed ${size} ${i === pos.step ? 'border-arrow bg-white/5 text-white' : 'border-transparent text-white/35'}`}>{n}</p>
      ))}
    </div>
  );
}

/** Who speaks now, and a reminder when the next click hands over to someone else. */
function SpeakerLine({ pos, upcoming }: { pos: Pos; upcoming: Pos | null }) {
  const now = member(speakerAt(pos.slide, pos.step));
  const next = upcoming ? member(speakerAt(upcoming.slide, upcoming.step)) : null;
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[17px]">
      <span className="text-white/50">Speaking</span><b>{now.name}</b><span className="text-lilac">{now.role}</span>
      {next && next.id !== now.id && <span className="ml-auto rounded-lg bg-arrow px-3 py-1 font-bold text-ink">Next click: hand over to {next.first}</span>}
    </div>
  );
}

export function Presenter({ pos, prev, next, restart }: { pos: Pos; prev: () => void; next: () => void; restart: () => void }) {
  const api = useDeckApi();
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => { if (pos.slide > 0 || pos.step > 0) setRunning(true); }, [pos.slide, pos.step]);
  useEffect(() => { if (!running) return; const t = setInterval(() => setElapsed((e) => e + 1), 1000); return () => clearInterval(t); }, [running]);

  const slide = SLIDES[pos.slide];
  const planned = SLIDES.slice(0, pos.slide + 1).reduce((a, s) => a + s.seconds, 0);
  const upcoming: Pos | null = pos.step < slide.notes.length - 1 ? { ...pos, step: pos.step + 1 } : pos.slide < SLIDES.length - 1 ? { ...pos, slide: pos.slide + 1, step: 0 } : null;
  const preview = (p: Pos) => (
    <DeckContext.Provider value={{ ...api, reduced: true, preview: true }}><MotionConfig reducedMotion="always"><div className="pointer-events-none aspect-video w-full overflow-hidden rounded-xl border border-white/15" inert><Stage key={`${p.slide}-${p.step}`} pos={p} /></div></MotionConfig></DeckContext.Provider>
  );

  return (
    <div className="grid h-full grid-cols-1 gap-6 overflow-auto bg-[#090a12] p-6 lg:grid-cols-[1.15fr_1fr] lg:overflow-hidden">
      <div className="flex min-h-0 flex-col gap-4">
        <div className="text-sm font-bold uppercase tracking-widest text-lilac">Now · {pos.slide + 1}/{SLIDES.length} · {slide.title}</div>
        {preview(pos)}
        <div className="text-sm font-bold uppercase tracking-widest text-white/40">Next</div>
        <div className="w-1/2">{upcoming ? preview(upcoming) : <div className="text-white/40">End of the story.</div>}</div>
      </div>
      <div className="flex min-h-0 flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <button onClick={() => setRunning((r) => !r)} title="Start or pause the timer" className="tnum text-6xl font-bold">{clock(elapsed)}</button>
          <div className="text-right text-sm text-white/50">this slide ≈ {slide.seconds}s<br />aim to leave it by {clock(planned)} of {clock(TOTAL)}</div>
        </div>
        <SpeakerLine pos={pos} upcoming={upcoming} />
        <div className="min-h-[200px] flex-1 overflow-auto pr-2"><Notes pos={pos} /></div>
        <div className="flex gap-3">
          <button onClick={prev} className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 py-4"><ChevronLeft /> Back</button>
          <button onClick={next} className="flex flex-[2] items-center justify-center gap-2 rounded-xl bg-brand py-4 font-bold">Next <ChevronRight /></button>
          <button onClick={() => { restart(); setElapsed(0); setRunning(false); }} className="flex items-center gap-2 rounded-xl border border-white/20 px-5 py-4"><RotateCcw size={18} /> Restart</button>
        </div>
      </div>
    </div>
  );
}

import { ChevronLeft, ChevronRight, Expand, Keyboard, MonitorSpeaker, NotebookText, RotateCcw, Sparkles, Zap } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SLIDES } from './deck';
import { DeckContext } from './engine/context';
import { Notes, Presenter } from './engine/Presenter';
import { Stage } from './engine/Stage';
import { useDeck } from './engine/useDeck';

const isPresenter = new URLSearchParams(location.search).has('presenter');
const STEPS = SLIDES.map((s) => s.notes.length);
const KEYS = [['→  Space  PageDown', 'Next'], ['←  Backspace  PageUp', 'Back'], ['Home / End', 'First / last slide'], ['F', 'Fullscreen'], ['P', 'Presenter window'], ['N', 'Notes on this screen'], ['M', 'Reduce motion'], ['R', 'Restart'], ['?', 'This help']];

const fullscreen = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.(); };
const openPresenter = () => window.open(`${location.pathname}?presenter${location.hash}`, 'sellerflow-presenter', 'width=1300,height=800');

export default function App() {
  const { pos, next, prev, go, restart } = useDeck(STEPS, isPresenter);
  const system = useReducedMotion();
  const [override, setOverride] = useState<boolean | null>(null);
  const reduced = override ?? !!system;
  const [notes, setNotes] = useState(false);
  const [help, setHelp] = useState(false);
  const [chrome, setChrome] = useState(true);
  const idle = useRef<number>(0);

  const wake = () => { setChrome(true); clearTimeout(idle.current); idle.current = window.setTimeout(() => setChrome(false), 2600); };
  useEffect(() => { wake(); return () => clearTimeout(idle.current); }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement;
      // a focused slider keeps its arrow keys
      if (target instanceof HTMLInputElement && target.type === 'range' && e.key.startsWith('Arrow')) return;
      // a control reached by keyboard keeps Space and Enter
      if ((e.key === ' ' || e.key === 'Enter') && target.matches('button:focus-visible, a:focus-visible')) return;
      const k = e.key.toLowerCase();
      if (['arrowright', 'arrowdown', 'pagedown', ' ', 'enter'].includes(k)) next();
      else if (['arrowleft', 'arrowup', 'pageup', 'backspace'].includes(k)) prev();
      else if (k === 'home') go(0);
      else if (k === 'end') go(SLIDES.length - 1);
      else if (k === 'f') fullscreen();
      else if (k === 'p' && !isPresenter) openPresenter();
      else if (k === 'n') setNotes((v) => !v);
      else if (k === 'm') setOverride(!reduced);
      else if (k === 'r') restart();
      else if (k === '?') setHelp((v) => !v);
      else if (k === 'escape') { setHelp(false); setNotes(false); }
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, go, restart, reduced]);

  const touch = useRef<number | null>(null);
  const api = useMemo(() => ({ reduced, preview: false, next, restart, go }), [reduced, next, restart, go]);

  const btn = 'flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:bg-white/15';

  return (
    <DeckContext.Provider value={api}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
        {isPresenter ? <Presenter pos={pos} prev={prev} next={next} restart={restart} /> : (
          <main className={`relative h-full w-full ${chrome ? '' : 'cursor-none'}`} onMouseMove={wake}
            // a mouse click must not leave focus on a demo button, or Space would press it again
            onClick={(e) => { if (e.detail > 0) (e.target as HTMLElement).closest<HTMLElement>('button, a')?.blur(); }}
            onTouchStart={(e) => { touch.current = (e.target as HTMLElement).closest('[data-noswipe]') ? null : e.touches[0].clientX; wake(); }}
            onTouchEnd={(e) => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) (dx < 0 ? next : prev)(); }}>
            <Stage pos={pos} />

            {/* progress: one segment per slide */}
            <nav aria-label="Slides" className="absolute inset-x-6 bottom-3 z-40 flex gap-1.5">
              {SLIDES.map((s, i) => (
                <button key={s.title} onClick={() => go(i)} title={`${i + 1}. ${s.title}`} aria-label={`Go to slide ${i + 1}: ${s.title}`} aria-current={i === pos.slide} className="group h-4 flex-1">
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/15 group-hover:bg-white/35">
                    <motion.span className="block h-full bg-arrow" initial={false} animate={{ width: i < pos.slide ? '100%' : i === pos.slide ? `${((pos.step + 1) / STEPS[i]) * 100}%` : '0%' }} />
                  </span>
                </button>
              ))}
            </nav>

            <motion.div animate={{ opacity: chrome ? 1 : 0, y: chrome ? 0 : 12 }} className={`absolute bottom-9 left-6 z-40 flex items-center rounded-full border border-white/10 bg-black/65 p-1 ${chrome ? '' : 'pointer-events-none'}`}>
              <button className={btn} onClick={prev} aria-label="Previous"><ChevronLeft size={20} /></button>
              <span className="tnum w-14 text-center text-sm text-white/60">{pos.slide + 1}/{SLIDES.length}</span>
              <button className={btn} onClick={next} aria-label="Next"><ChevronRight size={20} /></button>
              <span className="mx-1 h-5 w-px bg-white/15" />
              <button className={btn} onClick={restart} aria-label="Restart" title="Restart (R)"><RotateCcw size={18} /></button>
              <button className={`${btn} max-sm:hidden`} onClick={openPresenter} aria-label="Presenter mode" title="Presenter mode (P)"><MonitorSpeaker size={18} /></button>
              <button className={btn} onClick={() => setNotes((v) => !v)} aria-label="Speaker notes" title="Notes (N)"><NotebookText size={18} /></button>
              <button className={btn} onClick={() => setOverride(!reduced)} aria-label={reduced ? 'Enable motion' : 'Reduce motion'} title="Motion (M)">{reduced ? <Zap size={18} /> : <Sparkles size={18} />}</button>
              <button className={btn} onClick={fullscreen} aria-label="Fullscreen" title="Fullscreen (F)"><Expand size={18} /></button>
              <button className={`${btn} max-sm:hidden`} onClick={() => setHelp((v) => !v)} aria-label="Keyboard help" title="Help (?)"><Keyboard size={18} /></button>
            </motion.div>

            <AnimatePresence>
              {notes && (
                <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.4 }} className="absolute inset-y-0 right-0 z-50 w-[min(460px,100%)] overflow-auto border-l border-white/10 bg-[#0b0d18]/97 p-6">
                  <div className="mb-4 flex justify-between text-sm font-bold uppercase tracking-widest text-lilac">{SLIDES[pos.slide].title}<button onClick={() => setNotes(false)} className="text-white/50">Close</button></div>
                  <Notes pos={pos} size="text-[18px]" />
                </motion.aside>
              )}
              {help && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setHelp(false)} className="absolute inset-0 z-50 flex items-center justify-center bg-black/75 p-6">
                  <dl className="grid grid-cols-[auto_auto] gap-x-10 gap-y-3 rounded-3xl bg-panel p-10">
                    {KEYS.map(([k, v]) => <div key={k} className="contents"><dt className="font-mono text-arrow">{k}</dt><dd>{v}</dd></div>)}
                  </dl>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-x-0 top-6 z-40 hidden text-center text-sm text-white/50 portrait:max-md:block">Rotate your device for the full experience</div>
          </main>
        )}
      </MotionConfig>
    </DeckContext.Provider>
  );
}

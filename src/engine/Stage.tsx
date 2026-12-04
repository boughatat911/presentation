import { AnimatePresence, motion, type TargetAndTransition } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';
import { SLIDES, type Transition } from '../deck';
import { Backdrop, Mark } from './Backdrop';
import { useDeckApi } from './context';
import type { Pos } from './useDeck';

const ENTER: Record<Transition, [TargetAndTransition, TargetAndTransition]> = {
  fade: [{ opacity: 0 }, { opacity: 1 }],
  iris: [{ clipPath: 'circle(0% at 50% 50%)', opacity: 1 }, { clipPath: 'circle(120% at 50% 50%)', opacity: 1, transitionEnd: { clipPath: 'none' } }],
  wipe: [{ clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }, { clipPath: 'polygon(-30% 0, 100% 0, 100% 100%, 0% 100%)', transitionEnd: { clipPath: 'none' } }],
  zoom: [{ opacity: 0, scale: 1.16, filter: 'blur(18px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }],
  rise: [{ opacity: 0, y: 220 }, { opacity: 1, y: 0 }],
  slide: [{ opacity: 0, x: 420 }, { opacity: 1, x: 0 }],
};

/** A fixed 1920×1080 canvas, scaled to whatever screen it is shown on. */
export function Stage({ pos }: { pos: Pos }) {
  const { reduced } = useDeckApi();
  const host = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const el = host.current!;
    const fit = () => setScale(Math.min(el.clientWidth / 1920, el.clientHeight / 1080));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const slide = SLIDES[pos.slide];
  const [from, to] = ENTER[reduced ? 'fade' : slide.enter];
  const { Component } = slide;

  return (
    <div ref={host} className={`relative h-full w-full overflow-hidden ${reduced ? 'reduce' : ''}`} style={{ background: slide.bg[0] }}>
      <div className="absolute left-1/2 top-1/2 h-[1080px] w-[1920px] overflow-hidden" style={{ transform: `translate(-50%,-50%) scale(${scale})` }}>
        <Backdrop slide={slide} index={pos.slide} reduced={reduced} />
        <AnimatePresence initial={false}>
          <motion.section key={`${pos.slide}-${pos.run}`} aria-label={`Slide ${pos.slide + 1}: ${slide.title}`} className="absolute inset-0"
            initial={from} animate={to}
            exit={{ opacity: 0, scale: reduced ? 1 : 0.94, pointerEvents: 'none', transition: { duration: reduced ? 0.2 : 0.55 } }}
            transition={{ duration: reduced ? 0.3 : 1.05, ease: [0.76, 0, 0.18, 1], delay: reduced ? 0 : 0.2 }}>
            <Component step={pos.step} />
          </motion.section>
        </AnimatePresence>
        <Mark index={pos.slide} step={pos.step} reduced={reduced} />
      </div>
    </div>
  );
}

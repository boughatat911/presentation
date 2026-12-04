import { animate, motion } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useDeckApi } from '../engine/context';

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Words rise out of a mask, one after another. */
export function Reveal({ text, delay = 0, className = '', wordClass = '', stagger = 0.07 }: {
  text: string; delay?: number; className?: string; wordClass?: string; stagger?: number;
}) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-top" style={{ padding: '0.04em 0.06em 0.14em', margin: '-0.04em -0.06em -0.14em', marginRight: '0.2em' }}>
          <motion.span
            className={`inline-block ${wordClass}`}
            initial={{ y: '115%', rotate: 4 }}
            animate={{ y: '0%', rotate: 0 }}
            transition={{ duration: 0.95, ease: EASE, delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Fade({ children, delay = 0, y = 30, className = '', style }: {
  children: ReactNode; delay?: number; y?: number; className?: string; style?: CSSProperties;
}) {
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

/** Number that counts toward its new value. */
export function Count({ to, from = 0, duration = 1.2, delay = 0, decimals = 0 }: {
  to: number; from?: number; duration?: number; delay?: number; decimals?: number;
}) {
  const { reduced } = useDeckApi();
  const [v, setV] = useState(reduced ? to : from);
  const last = useRef(from);
  useEffect(() => {
    if (reduced) { setV(to); return; }
    const c = animate(last.current, to, { duration, delay, ease: EASE, onUpdate: (x) => { last.current = x; setV(x); } });
    return () => c.stop();
  }, [to, duration, delay, reduced]);
  return <span className="tnum">{v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>;
}

/** Counts up through `length` phases on a timer; reduced motion jumps to the last one. */
export function useSequence(length: number, interval: number, key: unknown = 0, start = 600) {
  const { reduced } = useDeckApi();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) { setI(length - 1); return; }
    setI(0);
    const timers = Array.from({ length: length - 1 }, (_, n) => setTimeout(() => setI(n + 1), start + n * interval));
    return () => timers.forEach(clearTimeout);
  }, [length, interval, key, start, reduced]);
  return [i, setI] as const;
}

export function Sample({ children = 'Illustrative sample data' }: { children?: ReactNode }) {
  return <div className="absolute bottom-[46px] right-[60px] text-[15px] tracking-wide text-white/35">{children}</div>;
}

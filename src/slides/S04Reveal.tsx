import gsap from 'gsap';
import { motion } from 'motion/react';
import { useLayoutEffect, useRef } from 'react';
import { asset, PRODUCT } from '../config';
import { useDeckApi, type SlideProps } from '../engine/context';
import { EASE, Fade, Reveal } from '../ui/kit';

// loose threads from every edge, all ending behind the logo
const THREADS = Array.from({ length: 26 }, (_, i) => {
  const a = (i / 26) * Math.PI * 2;
  const x = 960 + Math.cos(a) * 1250, y = 390 + Math.sin(a) * 900;
  const bend = i % 2 ? 520 : -520;
  return `M ${x} ${y} C ${960 + Math.cos(a + 1.1) * 700} ${390 + Math.sin(a + 1.1) * 560}, ${960 + bend * Math.sin(a)} ${390 - bend * Math.cos(a) * 0.6}, 960 390`;
});

export default function RevealSlide(_: SlideProps) {
  const { reduced } = useDeckApi();
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo('.thread', { strokeDasharray: '0.28 1', strokeDashoffset: 0.28, opacity: 0 },
        { strokeDashoffset: -1, opacity: 1, duration: 1.7, ease: 'power3.in', stagger: { each: 0.018, from: 'random' } })
        .fromTo('.flash', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, ease: 'power4.out' }, 1.85)
        .to('.flash', { scale: 4, opacity: 0, duration: 1.2, ease: 'power2.out' }, 2.03)
        .fromTo('.ring', { scale: 0.1, opacity: 0.9 }, { scale: 3.4, opacity: 0, duration: 1.8, ease: 'expo.out', stagger: 0.16 }, 1.9);
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  const t = reduced ? 0 : 2;
  return (
    <div ref={root} className="absolute inset-0">
      {!reduced && (
        <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
          {THREADS.map((d, i) => <path key={i} className="thread" d={d} pathLength={1} fill="none" stroke={['#7d74ff', '#a45cff', '#f59e2b'][i % 3]} strokeWidth={2.5} opacity={0} />)}
        </svg>
      )}
      {!reduced && <div className="flash absolute left-[760px] top-[190px] h-[400px] w-[400px] rounded-full opacity-0" style={{ background: 'radial-gradient(circle, #fff 0%, #a998fa 30%, transparent 70%)' }} />}
      {!reduced && [0, 1, 2].map((i) => <div key={i} className="ring absolute left-[660px] top-[90px] h-[600px] w-[600px] rounded-full border border-lilac/60 opacity-0" />)}

      {/* the logo mark itself is the deck-wide shared element, drawn by the stage */}
      <motion.div className="absolute left-[540px] top-[612px] w-[840px]" initial={{ clipPath: 'inset(0 100% 0 0)', x: -40 }} animate={{ clipPath: 'inset(0 0% 0 0)', x: 0 }} transition={{ duration: 1.2, ease: EASE, delay: t + 0.45 }}>
        <img src={asset('assets/sellerflow-wordmark.png')} alt={PRODUCT.name} className="w-full" />
      </motion.div>

      <div className="absolute inset-x-0 top-[790px] text-center">
        <div className="display text-[62px]"><Reveal text={PRODUCT.tagline} delay={t + 1.2} stagger={0.12} /></div>
        <Fade delay={t + 2.2}><div className="mt-5 text-[30px] font-light text-mist">{PRODUCT.promise}</div></Fade>
      </div>
      <Fade delay={t + 2.8} y={0} className="absolute bottom-[46px] right-[60px] text-[15px] tracking-[.25em] text-white/35">THE {PRODUCT.project.toUpperCase()} PROJECT</Fade>
    </div>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';

export type Pos = { slide: number; step: number; dir: 1 | -1; run: number };
type Msg = { type: 'pos'; pos: Pos } | { type: 'hello' };

const CHANNEL = 'sellerflow-deck';

/** Slide + step position, mirrored between the audience window and the presenter window. */
export function useDeck(steps: number[], isPresenter: boolean) {
  const [pos, setPos] = useState<Pos>(() => {
    const n = Number(location.hash.replace('#', '')) - 1;
    return { slide: n >= 0 && n < steps.length ? n : 0, step: 0, dir: 1, run: 0 };
  });
  const posRef = useRef(pos);
  posRef.current = pos;
  const channel = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    const bc = new BroadcastChannel(CHANNEL);
    channel.current = bc;
    bc.onmessage = ({ data }: MessageEvent<Msg>) => {
      if (data.type === 'pos') { posRef.current = data.pos; setPos(data.pos); }
      else if (!isPresenter) bc.postMessage({ type: 'pos', pos: posRef.current } satisfies Msg);
    };
    if (isPresenter) bc.postMessage({ type: 'hello' } satisfies Msg);
    return () => bc.close();
  }, [isPresenter]);

  useEffect(() => { history.replaceState(null, '', `${location.pathname}${location.search}#${pos.slide + 1}`); }, [pos.slide]);

  const commit = useCallback((next: Pos) => {
    posRef.current = next;
    setPos(next);
    channel.current?.postMessage({ type: 'pos', pos: next } satisfies Msg);
  }, []);

  const next = useCallback(() => {
    const p = posRef.current;
    if (p.step < steps[p.slide] - 1) commit({ ...p, step: p.step + 1, dir: 1 });
    else if (p.slide < steps.length - 1) commit({ ...p, slide: p.slide + 1, step: 0, dir: 1 });
  }, [steps, commit]);

  const prev = useCallback(() => {
    const p = posRef.current;
    if (p.step > 0) commit({ ...p, step: p.step - 1, dir: -1 });
    else if (p.slide > 0) commit({ ...p, slide: p.slide - 1, step: steps[p.slide - 1] - 1, dir: -1 });
  }, [steps, commit]);

  const go = useCallback((slide: number, step = 0) => {
    const p = posRef.current;
    const s = Math.max(0, Math.min(steps.length - 1, slide));
    commit({ ...p, slide: s, step: Math.max(0, Math.min(steps[s] - 1, step)), dir: s >= p.slide ? 1 : -1 });
  }, [steps, commit]);

  const restart = useCallback(() => commit({ slide: 0, step: 0, dir: -1, run: posRef.current.run + 1 }), [commit]);

  return { pos, next, prev, go, restart };
}

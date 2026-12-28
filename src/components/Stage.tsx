'use client';
import { useEffect, useRef } from 'react';

/** トップの粒子シーン。描画コードは分割し、初期表示を妨げない */
export default function Stage() {
  const view = useRef<HTMLDivElement>(null), layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined, gone = false;
    import('@/lib/scene').then(({ startScene }) => {
      const journey = view.current?.closest<HTMLElement>('.journey');
      if (!gone && journey && view.current && layer.current) stop = startScene(journey, view.current, layer.current);
    });
    return () => { gone = true; stop?.(); };
  }, []);
  return (
    <div className="stagewrap" aria-hidden="true"><div className="view" ref={view}>
      <div className="sky"><i /><i /><i /><i /><i /></div><div className="cities" ref={layer} />
    </div></div>
  );
}

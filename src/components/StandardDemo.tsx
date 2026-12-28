'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

const CX = 320, CY = 200, K = 48;
const nodes = [{ x: 92, y: 82, name: '日本' }, { x: 548, y: 82, name: 'ヨーロッパ' }, { x: 92, y: 330, name: '北米' }, { x: 548, y: 330, name: 'アジア' }].map((n) => {
  const s = n.x < CX ? 1 : -1, px = n.x + s * 72, py = n.y + (CY - n.y) * 0.2, hx = CX - s * 74, hy = CY + (n.y - CY) * 0.3;
  return { ...n, px, py, hx, hy, mx: (px + hx) / 2, my: (py + hy) / 2 };
});
/* 接続部の輪郭：三角・ひし形・星・十字 */
const poly = (sides: number, r: number) => (a: number) => { const s = (Math.PI * 2) / sides; return r / Math.cos(((a + Math.PI / 2 + Math.PI * 4) % s) - s / 2); };
const outlines = [poly(3, 0.55), poly(4, 0.74), (a: number) => 0.78 + 0.24 * Math.cos(5 * (a + Math.PI / 2)), (a: number) => { const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); return Math.max(c, s) > 0.93 ? 1.04 : Math.min(1.04, 0.4 / Math.min(c, s)); }];
/** t=0 で各地域の形、t=1 で共通の円 */
const plug = (n: number, t: number) => Array.from({ length: K }, (_, i) => { const a = (i / K) * Math.PI * 2, r = (outlines[n](a) * (1 - t) + 0.86 * t) * 25; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(' ');

/** 「国際標準があるとき・ないとき」の図解。表示後に自動で一度だけ切り替わる */
export default function StandardDemo() {
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null), plugs = useRef<(SVGPolygonElement | null)[]>([]), pos = useRef(0), touched = useRef(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); timer = setTimeout(() => { if (!touched.current) setOn(true); }, 1700); } }, { threshold: 0.55 });
    io.observe(box.current!);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);
  useEffect(() => {
    const goal = on ? 1 : 0, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const step = () => {
      pos.current = still || Math.abs(goal - pos.current) < 0.004 ? goal : pos.current + (goal - pos.current) * 0.12;
      plugs.current.forEach((p, n) => p?.setAttribute('points', plug(n, pos.current)));
      if (pos.current !== goal) raf = requestAnimationFrame(step);
    };
    step();
    return () => cancelAnimationFrame(raf);
  }, [on]);
  const choose = (v: boolean) => () => { touched.current = true; setOn(v); };

  return (
    <div className={`demo rv${on ? ' on' : ''}`} ref={box}>
      <div className="sw" role="group" aria-label="国際標準の有無を切り替え">
        <button type="button" aria-pressed={!on} onClick={choose(false)}>標準がないとき</button>
        <button type="button" aria-pressed={on} onClick={choose(true)}>標準があるとき</button>
      </div>
      <svg viewBox="0 0 640 410" role="img" aria-label="4つの地域の機器が、標準がないと接続部の形が合わずつながらず、国際標準があると同じ形になり互いにつながる図">
        {nodes.map((n, i) => (
          <g key={n.name}>
            <line className="ln" x1={n.px} y1={n.py} x2={n.hx} y2={n.hy} />
            <path className="cut" d={`M${n.mx - 9} ${n.my - 9}l18 18m0-18l-18 18`} />
            <circle className="pk" r={6} cx={n.px} cy={n.py} style={{ '--x': `${n.hx - n.px}px`, '--y': `${n.hy - n.py}px`, '--d': `${i * 0.28}s` } as CSSProperties} />
            <g transform={`translate(${n.x} ${n.y})`}><rect className="dev" x={-27} y={-46} width={54} height={92} rx={9} /><path className="dev" d="M-7 34h14" /><text y={74}>{n.name}</text></g>
            <g transform={`translate(${n.px} ${n.py})`}><polygon className="plug" ref={(el) => { plugs.current[i] = el; }} /></g>
          </g>
        ))}
        <circle className="hub" cx={CX} cy={CY} r={78} /><circle className="core" cx={CX} cy={CY} r={64} />
        <text className="a" x={CX} y={CY + 6}>規格がばらばら</text><text className="b" x={CX} y={CY + 6}>国際標準</text>
      </svg>
      <div className="cap" aria-live="polite"><p className="a">国やメーカーごとに仕様が違うと、機器どうしはつながりません。</p><p className="b">世界共通のルールがあるから、どの国の機器でもつながります。</p></div>
    </div>
  );
}

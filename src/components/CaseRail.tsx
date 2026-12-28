'use client';
import { useEffect, useRef, useState } from 'react';
import { cases } from '@/lib/data';
import { CaseCard } from './sections';
import { Arrow, Title } from './ui';

/** 事例の横スクロール */
export default function CaseRail() {
  const track = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ width: 40, left: 0, start: true, end: false });
  useEffect(() => {
    const s = track.current!;
    const update = () => {
      const max = s.scrollWidth - s.clientWidth, w = s.clientWidth / s.scrollWidth;
      setPos({ width: w * 100, left: (max > 0 ? s.scrollLeft / max : 0) * (1 - w) * 100, start: s.scrollLeft < 4, end: s.scrollLeft > max - 4 });
    };
    update();
    s.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(s);
    return () => { s.removeEventListener('scroll', update); ro.disconnect(); };
  }, []);
  const move = (d: number) => () => {
    const s = track.current!;
    s.scrollBy({ left: d * ((s.firstElementChild as HTMLElement).offsetWidth + 20), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <>
      <div className="rail-head"><Title en="Case Study">事例紹介</Title>
        <div className="arrows"><button className="prev" type="button" aria-label="前の事例" disabled={pos.start} onClick={move(-1)}><Arrow /></button><button className="next" type="button" aria-label="次の事例" disabled={pos.end} onClick={move(1)}><Arrow /></button></div>
      </div>
      <div className="rail-track" ref={track} tabIndex={0} role="region" aria-label="事例一覧（横にスクロールできます）">{cases.map((c) => <CaseCard key={c.text[0]} item={c} />)}</div>
      <div className="rail-bar"><i style={{ width: `${pos.width}%`, left: `${pos.left}%` }} /></div>
    </>
  );
}

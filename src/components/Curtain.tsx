'use client';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import mark from '@/assets/img/mark.png';

const LEAVE = 520;

/** ページ遷移の幕。内部リンクを受け取り、幕が閉じてから遷移し、新しいページで開く */
export default function Curtain() {
  const router = useRouter();
  const path = usePathname();
  const [warm, setWarm] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin) return;
      if (a.pathname === location.pathname || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault(); // next/link は defaultPrevented を見て遷移を中止する
      if (root.classList.contains('leaving')) return;
      setWarm(a.pathname === '/english');
      root.classList.add('leaving');
      const to = a.pathname + a.search + a.hash;
      router.prefetch(to);
      timers.current.push(setTimeout(() => router.push(to), LEAVE), setTimeout(() => root.classList.remove('leaving'), 8000));
    };
    addEventListener('click', click, true);
    return () => removeEventListener('click', click, true);
  }, [router]);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('leaving')) return;
    timers.current.forEach(clearTimeout);
    root.classList.add('arriving');
    root.classList.remove('leaving');
    timers.current = [setTimeout(() => root.classList.add('arrived'), 60), setTimeout(() => root.classList.remove('arriving', 'arrived'), 900)];
  }, [path]);

  return <div className="curtain" data-tone={warm ? 'warm' : undefined} aria-hidden="true"><span><Image src={mark} alt="" loading="eager" /></span></div>;
}

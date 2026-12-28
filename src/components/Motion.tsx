'use client';
import { useEffect } from 'react';

/**
 * スクロール連動の動き（template.tsx からページごとに起動）
 *  .rv / .wipe … 画面に入ったら data-in を付与   [data-count] … 数字のカウント
 *  [data-par] … 写真の視差                       .flow … 工程線の進行
 */
export default function Motion() {
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const all = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
    let alive = true;

    const count = (el: HTMLElement) => {
      const to = Number(el.dataset.count), from = Number(el.dataset.from ?? 0);
      let t0 = 0;
      const step = (t: number) => {
        t0 ||= t;
        const k = alive ? Math.min(1, (t - t0) / 1500) : 1;
        el.textContent = String(Math.round(from + (to - from) * (1 - (1 - k) ** 4)));
        if (k < 1) requestAnimationFrame(step);
      };
      if (!still) requestAnimationFrame(step);
    };
    // 切り抜きで隠した画像は loading="lazy" が働かないため、近づいたら先に読み込みを始める
    const early = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) {
        early.unobserve(e.target);
        e.target.querySelector('img')!.loading = 'eager';
      }
    }, { rootMargin: '900px 0px' });
    all('.wipe:not([data-in])').forEach((e) => early.observe(e));

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) {
        const el = e.target as HTMLElement;
        const img = el.classList.contains('wipe') ? el.querySelector('img') : null;
        const show = () => { el.dataset.in = ''; };
        io.unobserve(el);
        if (img && !(img.complete && img.naturalWidth)) {
          img.loading = 'eager';
          img.decode().then(show, show);
        } else show();
        if (el.dataset.count) count(el);
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    all('.rv:not([data-in]),.wipe:not([data-in]),[data-count]:not([data-in])').forEach((e) => io.observe(e));

    const photos = still ? [] : all('[data-par]');
    const flow = document.querySelector<HTMLElement>('.flow');
    const steps = flow ? [...flow.querySelectorAll('li')] : [];
    const tick = () => {
      for (const p of photos) {
        const r = p.parentElement!.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) p.style.transform = `translate3d(0,${(((r.top + r.height / 2 - innerHeight / 2) / innerHeight) * -9).toFixed(2)}%,0) scale(1.16)`;
      }
      if (flow) {
        const r = flow.getBoundingClientRect();
        const k = still ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.82 - r.top) / (r.height * 0.55 + innerHeight * 0.25)));
        flow.style.setProperty('--p', String(k));
        steps.forEach((l, i) => l.classList.toggle('on', k > i / 4 + 0.06));
      }
    };
    addEventListener('scroll', tick, { passive: true });
    addEventListener('resize', tick);
    tick();
    return () => { alive = false; io.disconnect(); early.disconnect(); removeEventListener('scroll', tick); removeEventListener('resize', tick); };
  }, []);
  return null;
}

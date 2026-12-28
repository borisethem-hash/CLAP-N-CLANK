'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import mark from '@/assets/img/mark.png';
import { businesses, COMPANY } from '@/lib/data';

const before = [{ href: '/about', label: '私たちについて' }];
const after = [{ href: '/works', label: '実績・取り組み' }, { href: '/company', label: '会社概要' }, { href: '/news', label: 'お知らせ' }];
const wide = () => innerWidth > 1080;

export const Logo = () => (
  <Link className="logo" href="/" aria-label={`${COMPANY} トップページ`}><Image src={mark} alt="" width={46} height={46} />CLAP-N-CLANK</Link>
);

export default function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState(false);
  const megaRef = useRef<HTMLLIElement>(null);
  const cur = (href: string) => (path === href ? 'page' as const : undefined);

  useEffect(() => {
    const scroll = () => setSolid(scrollY > 60);
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMega(false); setMenu(false); } };
    scroll();
    addEventListener('scroll', scroll, { passive: true });
    addEventListener('keydown', key);
    return () => { removeEventListener('scroll', scroll); removeEventListener('keydown', key); };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menu);
    return () => document.documentElement.classList.remove('menu-open');
  }, [menu]);

  const hover = (open: boolean) => (e: PointerEvent) => { if (e.pointerType === 'mouse' && wide()) setMega(open); };
  const toggle = (e: MouseEvent) => {
    // マウスではホバーで開いているため、クリックで閉じてしまわないようにする
    if (wide() && e.detail && matchMedia('(hover:hover)').matches) setMega(true); else setMega((v) => !v);
  };
  const close = (e: MouseEvent) => { if ((e.target as Element).closest('a')) { setMenu(false); setMega(false); } };
  const item = (i: { href: string; label: string }) => <li key={i.href}><Link href={i.href} aria-current={cur(i.href)}>{i.label}</Link></li>;

  return (
    <header className={`head${solid ? ' is-solid' : ''}`} onClick={close}>
      <Logo />
      <button className="burger" type="button" aria-label={menu ? 'メニューを閉じる' : 'メニューを開く'} aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}><i /></button>
      <nav className="nav" id="nav" aria-label="メインメニュー">
        <ul>
          {before.map(item)}
          <li ref={megaRef} className={`has-mega${mega ? ' is-open' : ''}`} onPointerEnter={hover(true)} onPointerLeave={hover(false)}
            onBlur={(e) => { if (!megaRef.current?.contains(e.relatedTarget)) setMega(false); }}>
            <button type="button" aria-expanded={mega} aria-current={businesses.some((b) => b.href === path) ? 'true' : undefined} onClick={toggle}>
              事業紹介<svg className="chev" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true"><path d="M1 1l4 4 4-4" /></svg>
            </button>
            <div className="mega"><ul>
              {businesses.map((b) => (
                <li key={b.href}><Link href={b.href} aria-current={cur(b.href)}><figure><Image src={b.image} alt="" sizes="400px" /></figure><b>{b.title}</b><small>{b.en}</small></Link></li>
              ))}
            </ul></div>
          </li>
          {after.map(item)}
        </ul>
        <Link className="cta" href="/contact" aria-current={cur('/contact')}>お問い合わせ</Link>
      </nav>
    </header>
  );
}

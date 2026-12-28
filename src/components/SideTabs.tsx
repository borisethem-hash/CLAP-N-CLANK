'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

/** 右端（スマホでは下部）に固定する、法人・保護者それぞれの入口 */
export default function SideTabs() {
  const path = usePathname();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(scrollY > innerHeight * 0.7 && scrollY + innerHeight < document.body.scrollHeight - 500);
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, [path]);
  if (path === '/contact') return null;
  return <aside className={`side${on ? ' is-on' : ''}`} aria-label="お問い合わせへの近道"><Link href="/contact#business">法人のご相談</Link><Link href="/contact#parent">保護者の皆様</Link></aside>;
}

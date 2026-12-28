import Link from 'next/link';
import { businesses, COMPANY } from '@/lib/data';
import { Logo } from './Header';

export default function Footer() {
  return (
    <footer className="foot"><div className="wrap">
      <div>
        <Logo />
        <nav aria-label="フッターメニュー">
          <div><Link href="/">HOME</Link><Link href="/about">私たちについて</Link><Link href="/company">会社概要</Link></div>
          <div>{businesses.map((b) => <Link key={b.href} href={b.href}>{b.title}</Link>)}</div>
          <div><Link href="/works">実績・取り組み</Link><Link href="/news">お知らせ</Link><Link href="/contact">お問い合わせ</Link><Link href="/contact#privacy">プライバシーポリシー</Link></div>
        </nav>
      </div>
      <p className="cp">© {COMPANY}</p>
    </div></footer>
  );
}

import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

const icon = { viewBox: '0 0 28 28', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, 'aria-hidden': true } as const;
export const Arrow = () => <svg {...icon}><path d="M4 14h19M16 7l7 7-7 7" /></svg>;
export const External = () => <svg {...icon}><path d="M12 7H6v15h15v-6M16 5h7v7M23 5L12 16" /></svg>;

/** 表示順の遅延（--n × 0.1秒） */
export const delay = (n: number) => ({ '--n': n }) as CSSProperties;

/** 文節ごとに改行位置を制御する見出し */
export const Phrases = ({ of }: { of: string[] }) => of.map((t) => <span className="jp" key={t}>{t}</span>);

type BtnProps = { href: string; children: ReactNode; tone?: 'corp' | 'edu' | 'white'; fill?: boolean };
/** corp＝直線・紺青、edu＝丸み・珊瑚色、white＝濃色背景用 */
export function Btn({ href, children, tone = 'corp', fill }: BtnProps) {
  const cls = ['btn', tone === 'edu' && 'c', tone === 'white' && 'w', fill && 'f'].filter(Boolean).join(' ');
  return href.startsWith('http')
    ? <a className={cls} href={href} target="_blank" rel="noopener">{children}<External /></a>
    : <Link className={cls} href={href}>{children}<Arrow /></Link>;
}
export const Go = ({ children }: { children: ReactNode }) => <span className="go">{children}<Arrow /></span>;

export function Title({ en, children, lead }: { en: string; children: ReactNode; lead?: string }) {
  return <div className="ttl rv"><p className="en">{en}</p><h2>{children}</h2>{lead && <p className="lead">{lead}</p>}</div>;
}

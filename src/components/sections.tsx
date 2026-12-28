import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import boardroom from '@/assets/img/boardroom.webp';
import { businesses, type Case, type News } from '@/lib/data';
import { External, Go } from './ui';

/** 三事業の写真パネル（ホバーで広がる） */
export const BusinessPanels = () => (
  <div className="trio rv">
    {businesses.map((b) => (
      <Link key={b.href} href={b.href}>
        <Image src={b.image} alt={b.alt} sizes="(max-width: 820px) 100vw, 50vw" />
        <span className="en">{b.en}</span><h3>{b.title}</h3><p>{b.text}</p><Go>詳しく見る</Go>
      </Link>
    ))}
  </div>
);

/** 技術が国際標準になるまでの4工程 */
const steps: { title: string; text: string; icon: ReactNode }[] = [
  { title: '技術分析', text: 'お客様の技術や事業の方向性を理解し、技術検討・分析を行います。', icon: <><circle pathLength={1} cx="50" cy="50" r="32" /><path pathLength={1} d="M74 74l26 26" /><path pathLength={1} className="hl" d="M30 52c6-20 12-20 18 0s12 18 20-4" /></> },
  { title: '標準化戦略', text: '開発要件を踏まえ、国際標準規格に対する提案方針・実施計画を策定します。', icon: <><path pathLength={1} d="M16 92l28-12 28 12 30-12V26L72 38 44 26 16 38z" /><path pathLength={1} d="M44 26v54M72 38v54" /><path pathLength={1} className="hl" d="M28 70c14-4 8-24 26-20s14-10 32-12M80 31l8 6-6 8" /></> },
  { title: '国際会議・交渉', text: '国際会合で提案を行い、各国の企業・参加者との技術議論・交渉を実施します。', icon: <><path pathLength={1} d="M12 22h58v38H40L26 74V60H12z" /><path pathLength={1} className="hl" d="M80 42h26v38H94v14L80 80H50V68" /><path pathLength={1} d="M26 36h30M26 47h20" /></> },
  { title: '規格への反映', text: '合意を形成しながら、国際標準規格へ反映していきます。', icon: <><path pathLength={1} d="M26 12h46l20 20v74H26z" /><path pathLength={1} d="M72 12v20h20M40 40h20M40 54h36" /><path pathLength={1} className="hl" d="M42 80l11 11 24-26" /></> },
];
export const Flow = () => (
  <ol className="flow">{steps.map((s) => <li key={s.title}><svg viewBox="0 0 118 118" aria-hidden="true">{s.icon}</svg><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
);

export function CaseCard({ item }: { item: Case }) {
  const body = <><span className="tag">{item.tag}</span><h3>{item.client}</h3><p>{item.text.map((t, i) => <span key={t}>{i > 0 && <br />}{t}</span>)}</p>{item.href && <Go>支援内容を見る</Go>}</>;
  return item.href ? <Link className="case" data-tag={item.tag} href={item.href}>{body}</Link> : <div className="case" data-tag={item.tag}>{body}</div>;
}

export const NewsRows = ({ items }: { items: News[] }) => (
  <div className="news rv">
    {items.map((n) => (
      <a key={n.href} href={n.href} target="_blank" rel="noopener">
        <time dateTime={n.date}>{n.date.replaceAll('-', '.')}</time><span className={`k${n.tag === 'お知らせ' ? ' n' : ''}`}>{n.tag}</span><span>{n.title}</span><External />
      </a>
    ))}
  </div>
);

/** 濃紺の写真背景＋縦書きの大見出し */
export function Statement({ id, image = boardroom, tate, heading = true, children }: { id?: string; image?: StaticImageData; tate: ReactNode; heading?: boolean; children: ReactNode }) {
  const Tate = heading ? 'h2' : 'p';
  return (
    <section className="msg sec" id={id}>
      <Image className="ph" data-par="" src={image} alt="" sizes="100vw" />
      <div className="wrap"><Tate className="tate rv">{tate}</Tate><div className="txt rv" style={{ '--n': 2 } as CSSProperties}>{children}</div></div>
    </section>
  );
}

/** ページ下部の二つの窓口 */
export const Gate = () => (
  <section className="gate" aria-label="お問い合わせ窓口">
    <Link href="/contact#business"><h2>法人のお客様</h2><p>お仕事のご相談・ご依頼など、お気軽にお問合せください。</p><Go>お問い合わせ</Go></Link>
    <Link href="/contact#parent"><h2>保護者の皆様</h2><p>教室のこと、教育方針のことなど、お気軽にお問合せください。</p><Go>教育に関するお問い合わせ</Go></Link>
  </section>
);

type TopProps = { name: string; en: string; image: StaticImageData; alt?: string; title?: ReactNode; sub?: string; anchors?: [id: string, label: string][]; edu?: boolean };
/** 下層ページの見出しとページ内メニュー */
export function PageTop({ name, en, image, alt = '', title = name, sub, anchors, edu }: TopProps) {
  const e = edu ? ' e' : '';
  return (
    <>
      <section className={`top${e}`}>
        <div className="bg"><Image src={image} alt={alt} preload sizes={edu ? '(max-width: 820px) 100vw, 50vw' : '100vw'} /></div>
        <div className="wrap">
          <nav className="crumb" aria-label="パンくずリスト"><Link href="/">HOME</Link> ／ {name}</nav>
          <p className="en">{en}</p><h1>{title}</h1>{sub && <p className="sub">{sub}</p>}
        </div>
      </section>
      {anchors && <nav className={`anchor${e}`} aria-label="ページ内メニュー"><ul className="wrap">{anchors.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul></nav>}
    </>
  );
}

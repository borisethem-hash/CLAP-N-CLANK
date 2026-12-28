import type { Metadata } from 'next';
import Link from 'next/link';
import boardroom from '@/assets/img/boardroom.webp';
import conference from '@/assets/img/conference.webp';
import { Gate, PageTop, Statement } from '@/components/sections';
import { Arrow, Btn, delay, Phrases, Title } from '@/components/ui';
import { businesses, deliReport } from '@/lib/data';

export const metadata: Metadata = { title: 'グローバル人材育成・文化・環境づくり', description: '国際標準化の模擬会合や実践的なプログラムを通じて、世界に挑戦する人と、その挑戦を支える組織の文化・環境づくりを支援しています。' };
const targets = [
  { who: '企業・組織', title: '国際標準化に挑戦する組織', text: '参加者自身が提案書作成、プレゼンテーション、議論、交渉を経験できる機会を提供します。', href: '#program', link: '教育プログラムを見る' },
  { who: '学生・若者', title: '世界の中での自分を考えたい人', text: '若者がリアルな国際活動に触れ、自分で考え、世界に向かって一歩を踏み出す機会をつくります。', href: '#case4', link: 'グローバルデリを見る' },
  { who: '子どもたち', title: '自分の言葉で世界に伝えたい子', text: '子ども向け英語スクール「Can Do Kids & Teens」を展開しています。', href: '/english', link: '子ども向け英語教育を見る' },
];
const program = [
  { tag: '教材', title: '国際標準化ノウハウの体系化・教材開発', text: ['暗黙知化されている国際標準化ノウハウや行動パターンを整理し、教材として体系化しました。'] },
  { tag: '学習', title: '学習機会の提供', text: ['開発した教材を用いて、数か月にわたる講義・ディスカッションを実施。'] },
  { tag: '実践', title: '国際標準化模擬会合の実施', text: ['実際の国際会合を模した環境をつくり、参加者自身が提案書作成、プレゼンテーション、議論、交渉を経験できる機会を提供しました。', '提案内容に対してあえて問題点を提示し、参加者自身が考え、議論し、合意形成を経験できるよう設計しました。'] },
];

export default function Culture() {
  return (
    <>
      <PageTop name={businesses[1].title} en={businesses[1].en} image={boardroom} title={<Phrases of={['グローバルな挑戦を', '支える', '文化・環境づくり']} />} sub={businesses[1].text} anchors={[['policy', '育成方針'], ['who', '対象'], ['program', '教育プログラム'], ['case4', 'グローバルデリ']]} />
      <section className="sec" id="policy"><div className="wrap split"><Title en="Policy"><Phrases of={['世界に挑戦する力は、', '知識を学ぶだけでは', '身につかない。']} /></Title>
        <div className="prose rv"><p>異なる文化や価値観を持つ人たちと向き合い、自分で考え、自分の意見を伝え、議論し、挑戦する。そうした実践の積み重ねを通じて、人は自ら成長していきます。</p><p>CNCは、人を一方的に「育てる」のではなく、一人ひとりが自ら考え、伝え、挑戦できる環境や機会をつくることを大切にしています。</p><p>国際標準化の模擬会合や実践的なプログラムなどを通じて、世界に挑戦する人と、その挑戦を支える組織の文化・環境づくりを支援しています。</p></div></div></section>
      <section className="sec mist" id="who"><div className="wrap"><Title en="For whom">世界へ踏み出す人と、支える組織へ</Title><div className="grid3">
        {targets.map((t, i) => <div className="case rv" data-tag="文化創り" style={delay(i)} key={t.who}><span className="tag">{t.who}</span><h3>{t.title}</h3><p>{t.text}</p>{t.href.startsWith('#') ? <a className="go" href={t.href}>{t.link}<Arrow /></a> : <Link className="go" href={t.href}>{t.link}<Arrow /></Link>}</div>)}
      </div></div></section>
      <section className="sec" id="program"><div className="wrap"><Title en="Program" lead="国際標準化活動に関する座学及び模擬会合で構成される３～６か月のグローバル人材育成プログラム（大手通信事業者様）"><Phrases of={['国際標準化に', '挑戦するための', '学習環境・実践機会づくり']} /></Title>
        <div style={{ marginTop: 48 }} id="case3">{program.map((p) => <article className="study rv" key={p.tag}><div><p className="tag">{p.tag}</p><h3>{p.title}</h3></div><div>{p.text.map((t, i) => <p key={t} style={i ? { marginTop: '1em' } : undefined}>{t}</p>)}</div></article>)}</div></div></section>
      <Statement id="case4" image={conference} tate="グローバルデリ">
        <p className="big" style={{ fontSize: 26 }}>若者がリアルな国際活動に触れ、自分で考え、世界に向かって一歩を踏み出す機会をつくります。</p><p>学生に実際の国際活動を体験する機会を提供し、異なる文化や価値観を持つ人々との交流を通じて、世界の中での自分について考えるきっかけをつくります。</p><p>2023年には3GPPシカゴ会合体験を開催しました。</p><Btn href={deliReport} tone="white">活動の様子を読む</Btn>
      </Statement>
      <Gate />
    </>
  );
}

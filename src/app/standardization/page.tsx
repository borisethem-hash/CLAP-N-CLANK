import type { Metadata } from 'next';
import Image from 'next/image';
import conference from '@/assets/img/conference.webp';
import { Flow, Gate, PageTop } from '@/components/sections';
import StandardDemo from '@/components/StandardDemo';
import { Phrases, Title } from '@/components/ui';
import { businesses } from '@/lib/data';

export const metadata: Metadata = { title: '国際標準化・技術コンサルティング', description: '3GPP・ITU-T等の標準化戦略、技術提案から、国際会合での技術交渉まで一貫して支援します。' };
const studies = [
  { id: 'case1', client: '大手通信事業者様', title: '国際標準化活動を通じて次世代ネットワークの開発支援', sub: '実施内容例 – 開発要件を国際標準へ反映するための標準化支援', lead: '次世代ネットワークの開発において、国際標準規格とネットワーク開発要件の整合性を確保するため、以下の活動を実施しました。',
    steps: ['計画：開発要件を踏まえ、国際標準規格に対する提案方針・実施計画を策定。', '提案書の作成：提案方針に基づき、国際標準化会合への提案書作成を支援。', '会合対応：国際会合で提案を行い、各国の企業・参加者との技術議論・交渉を実施。'] },
  { id: 'case2', client: '大手通信ベンダー様', title: '規格特許化を通じてリーダーシップの確立', sub: '実施内容例 – 規格特許化支援', lead: '知的財産活動と国際標準化活動を連動させ、対象技術分野における技術的なリーダーシップの確立を支援しました。',
    steps: ['発明及び特許明細書のドラフト作成。', '出願特許と国際標準規格の差分を分析し、必要に応じて国際標準化活動等の対応を実施。', '出願特許と国際標準規格の整合性を継続的に管理。'] },
];

export default function Standardization() {
  return (
    <>
      <PageTop name={businesses[0].title} en={businesses[0].en} image={conference} title={<Phrases of={['国際標準化・', '技術コンサルティング']} />} sub="日本の技術やアイデアを、世界の標準へ。" anchors={[['what', '国際標準化とは'], ['process', '支援の流れ'], ['strength', '強み'], ['cases', '事例紹介']]} />
      <section className="sec" id="what"><div className="wrap split"><div><Title en="What is standardization?"><Phrases of={['日本の技術や', 'アイデアを、', '世界の標準へ。']} /></Title>
        <div className="prose rv" style={{ marginTop: 28 }}><p>優れた技術やアイデアも、それだけでは世界の標準にはなりません。国際標準化の場で提案し、さまざまな国や企業と議論を重ね、合意を形成しながら国際標準規格へ反映していく必要があります。</p><p>CNCは、そのプロセスを技術と交渉の両面から支援します。</p></div></div><StandardDemo /></div></section>
      <section className="sec mist" id="process"><div className="wrap"><Title en="Process" lead="お客様の技術や事業の方向性を理解し、それを国際的なルールや技術仕様へつなげていくことを目指しています。">技術が国際標準になるまで</Title><Flow /></div></section>
      <section className="sec" id="strength"><div className="wrap split rev"><figure className="wipe" style={{ aspectRatio: '4/3' }}><Image src={conference} alt="国際会議の会場。マイクの先に聴衆が並ぶ" data-par="" sizes="(max-width: 820px) 100vw, 60vw" /></figure>
        <div><Title en="Strength"><Phrases of={['20年以上の経験で、', '現場に入り込んで', '支援します。']} /></Title><div className="prose rv" style={{ marginTop: 28 }}><p>20年以上にわたる国際標準化活動の経験を活かし、新技術創造、技術検討・分析だけでなく、各国の企業・参加者との議論や交渉まで、国際標準化活動の現場に入り込んで支援します。</p></div></div></div></section>
      <section className="sec mist" id="cases"><div className="wrap"><Title en="Case Study">事例紹介</Title><div style={{ marginTop: 48 }}>
        {studies.map((s) => (
          <article className="study rv" id={s.id} key={s.id}><div><p className="tag">{s.client}</p><h3 style={{ marginTop: 8 }}>{s.title}</h3></div>
            <div><h4>{s.sub}</h4><p>{s.lead}</p><ol className="steps">{s.steps.map((t, i) => <li key={t}><span>{i + 1}</span><p>{t}</p></li>)}</ol></div></article>
        ))}
      </div></div></section>
      <Gate />
    </>
  );
}

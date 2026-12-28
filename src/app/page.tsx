import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import cards from '@/assets/img/kids-cards.webp';
import flash from '@/assets/img/kids-flash.webp';
import gesture from '@/assets/img/kids-gesture.webp';
import CaseRail from '@/components/CaseRail';
import { BusinessPanels, Flow, Gate, NewsRows, Statement } from '@/components/sections';
import Stage from '@/components/Stage';
import StandardDemo from '@/components/StandardDemo';
import { Arrow, Btn, delay, Phrases, Title } from '@/components/ui';
import { businesses, CDK, news, type Business } from '@/lib/data';

const Letters = ({ text, from }: { text: string; from: number }) => (
  <span aria-hidden="true">{[...text].map((c, i) => <i key={i} style={{ '--i': i + from } as CSSProperties}>{c}</i>)}</span>
);
function Tale({ lines, business: b, light }: { lines: [string, string]; business: Business; light?: boolean }) {
  return (
    <section className={`scene${light ? ' lt' : ''}`}><div className="wrap"><div className="tale">
      <h2>{lines[0]}<br />{lines[1]}</h2>
      <div><p className="en">{b.en}</p><h3>{b.title}</h3><p>{b.text}</p><Link className="go" href={b.href}>事業内容を見る<Arrow /></Link></div>
    </div></div></section>
  );
}

export default function Home() {
  const latest = news[0];
  return (
    <>
      <div className="journey">
        <Stage />
        <section className="scene hero"><div className="wrap">
          <h1 aria-label="技術を、世界へ。人を、世界へ。"><Letters text="技術を、世界へ。" from={0} /><Letters text="人を、世界へ。" from={8} /></h1>
          <p className="say">CLAP-N-CLANKは、世界に挑戦する技術と人を応援する会社です。</p>
          <div className="doors"><Btn href="/standardization" fill>法人のお客様</Btn><Btn href="/english" tone="edu" fill>保護者の皆様</Btn></div>
          <div className="hot"><b>お知らせ</b><a href={latest.href} target="_blank" rel="noopener">{latest.date.replaceAll('-', '.')}　{latest.title}</a><span className="dl">スクロール<i /></span></div>
        </div></section>
        <Tale lines={['対象は、', '技術であったり、']} business={businesses[0]} />
        <Tale lines={['大人で', 'あったり、']} business={businesses[1]} />
        <Tale lines={['子どもで', 'あったりします。']} business={businesses[2]} light />
        <section className="scene lt"><div className="wrap"><div className="fin">
          <p>しかし、私たちが目指していることは同じです。</p>
          <h2><Phrases of={['世界に挑戦する', 'ための環境を', 'つくること。']} /></h2>
          <div style={{ marginTop: 28 }}><Btn href="/about">私たちについて</Btn></div>
        </div></div></section>
      </div>

      <section className="sec" id="business"><div className="wrap"><Title en="Our Business">事業紹介</Title><BusinessPanels /></div></section>

      <section className="sec mist"><div className="wrap">
        <div className="split">
          <div>
            <Title en="What is standardization?"><Phrases of={['国際標準化とは、', '世界共通のルールを', 'つくる仕事です。']} /></Title>
            <div className="prose rv" style={{ marginTop: 28 }}><p>優れた技術やアイデアも、それだけでは世界の標準にはなりません。</p><p>国際標準化の場で提案し、さまざまな国や企業と議論を重ね、合意を形成しながら国際標準規格へ反映していく必要があります。CNCは、そのプロセスを技術と交渉の両面から支援します。</p></div>
            <div className="rv" style={{ marginTop: 34 }}><Btn href="/standardization">支援の内容を見る</Btn></div>
          </div>
          <StandardDemo />
        </div>
        <Flow />
      </div></section>

      <section className="nums" aria-label="数字で見るCLAP-N-CLANK"><dl className="wrap">
        <div><dt>国際標準化活動の経験</dt><dd><span data-count="20">20</span><small>年以上</small></dd></div>
        <div><dt>設立（2月）</dt><dd><span data-count="2019" data-from="1990">2019</span><small>年</small></dd></div>
        <div><dt>世界への挑戦を支える事業</dt><dd><span data-count="3">3</span><small>つ</small></dd></div>
        <div><dt>Can Do Kids &amp; Teensの少人数クラス</dt><dd><small>最大</small><span data-count="6" data-from="30">6</span><small>人</small></dd></div>
      </dl></section>

      <section className="sec mist"><div className="wrap rail"><CaseRail /><div style={{ marginTop: 36 }}><Btn href="/works">実績・取り組みを見る</Btn></div></div></section>

      <Statement tate={<>人は、<br />自ら育つ。</>}>
        <p>私たちにできることは、その人が自ら考え、挑戦し、経験を重ねていける環境や機会、そして文化をつくることです。</p>
        <p>この考え方は、国際標準化・技術コンサルティング、グローバルな挑戦を支える文化・環境づくり、そしてCan Do Kids &amp; Teensを通じた英語教育事業まで、CLAP-N-CLANKのすべての事業に共通しています。</p>
        <p className="by">代表取締役　高倉 強</p><Btn href="/company#message" tone="white">代表メッセージを読む</Btn>
      </Statement>

      <section className="sec edu"><div className="wrap"><div className="split rev">
        <div className="pics">
          <figure className="p1 wipe rnd"><Image src={gesture} alt="先生と向き合い、身ぶりを交えて英語を学ぶ子どもたち" sizes="(max-width: 820px) 90vw, 50vw" /></figure>
          <figure className="p2 wipe rnd" style={delay(2)}><Image src={cards} alt="アルファベットのマットの上でカードを並べる子どもたち" sizes="(max-width: 820px) 50vw, 30vw" /></figure>
          <figure className="p3 wipe rnd" style={delay(4)}><Image src={flash} alt="絵カードを持つ子どもの手" sizes="(max-width: 820px) 40vw, 25vw" /></figure>
        </div>
        <div>
          <Title en="For parents"><Phrases of={['子どもたちの挑戦を', '支える教育環境づくり']} /></Title>
          <div className="prose rv" style={{ marginTop: 26 }}><p>私たちが目指しているのは、英語を学ぶことだけではありません。</p><p>子どもたちが英語を使って自分の考えや想いを伝え、世界に向かって挑戦し、その経験を通じて自ら成長していける環境をつくることです。</p></div>
          <div className="btns rv"><Btn href="/english" tone="edu" fill>教育への想いを読む</Btn><Btn href={CDK} tone="edu">教室の公式サイト</Btn></div>
        </div>
      </div></div></section>

      <section className="sec"><div className="wrap newsgrid"><div><Title en="News">お知らせ</Title><div className="rv" style={{ marginTop: 30 }}><Btn href="/news">一覧を見る</Btn></div></div><NewsRows items={news.slice(0, 4)} /></div></section>
      <Gate />
    </>
  );
}

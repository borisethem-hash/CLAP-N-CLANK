import type { Metadata } from 'next';
import conference from '@/assets/img/conference.webp';
import office from '@/assets/img/office.webp';
import { BusinessPanels, Gate, PageTop, Statement } from '@/components/sections';
import { Phrases, Title } from '@/components/ui';

export const metadata: Metadata = { title: '私たちについて', description: 'CLAP-N-CLANKは、世界に挑戦する技術と人を応援する会社です。3つの事業に共通する使命と価値観をご紹介します。' };
const values = [['考える', '自分の考えを持つ。'], ['伝える', '異なる文化や価値観を持つ人たちにそれを伝える。'], ['議論する', '議論し、ときには失敗する。'], ['挑戦する', 'そして、また挑戦する。']];

export default function About() {
  return (
    <>
      <PageTop name="私たちについて" en="About us" image={conference} title={<>技術を、世界へ。<br />人を、世界へ。</>} anchors={[['mission', '使命'], ['vision', '目指すこと'], ['values', '共通する価値観'], ['business', '事業紹介']]} />
      <section className="sec" id="mission"><div className="wrap split"><Title en="Mission"><Phrases of={['世界に挑戦する', '技術と人を', '応援する会社です。']} /></Title>
        <div className="prose rv"><p>国際標準化の世界で、さまざまな国や企業の人たちと議論し、新しい技術を世界のルールへとつなげる仕事に携わってきました。</p><p>その経験を通じて感じてきたのは、世界に挑戦するために必要なのは、優れた技術や知識だけではないということです。</p><p>自分の考えを持ち、異なる文化や価値観を持つ人たちにそれを伝え、議論し、ときには失敗しながら、また挑戦する。</p></div></div></section>
      <Statement id="vision" image={office} heading={false} tate={<>世界に挑戦する<br />環境をつくる。</>}>
        <h2 style={{ fontSize: 28, marginBottom: 20 }}>目指すこと</h2><p>人は誰かに「育てられる」のではなく、自ら学び、挑戦し、成長していくものだと私たちは考えています。</p><p>CLAP-N-CLANKは、世界に挑戦する技術と人が、自ら一歩を踏み出せる環境をつくり続けます。</p>
      </Statement>
      <section className="sec" id="values"><div className="wrap"><Title en="Values" lead="対象は、技術であったり、大人であったり、子どもであったりします。しかし、私たちが目指していることは同じです。">三つの事業に共通する価値観</Title><ul className="vals rv">{values.map(([t, d]) => <li key={t}><b>{t}</b><p>{d}</p></li>)}</ul></div></section>
      <section className="sec mist" id="business"><div className="wrap"><Title en="Our Business">事業紹介</Title><BusinessPanels /></div></section>
      <Gate />
    </>
  );
}

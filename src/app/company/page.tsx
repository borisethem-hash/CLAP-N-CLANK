import type { Metadata } from 'next';
import Image from 'next/image';
import kidsClass from '@/assets/img/kids-class.webp';
import office from '@/assets/img/office.webp';
import { Gate, PageTop } from '@/components/sections';
import { Btn, Title } from '@/components/ui';
import { CDK, COMPANY } from '@/lib/data';

export const metadata: Metadata = { title: '会社概要', description: '株式会社CLAP-N-CLANKの代表メッセージ、会社概要、沿革、グループ会社・パートナー会社をご紹介します。' };
const profile: [string, string[]][] = [['会社名', [COMPANY]], ['代表者', ['代表取締役　高倉 強']], ['事業内容', ['国際標準化・技術コンサルティング', 'グローバルな挑戦を支える文化・環境づくり', '英語教育事業']], ['設立年月日', ['2019年2月']], ['主要取引銀行', ['みずほ銀行　稲荷町支店']]];

export default function Company() {
  return (
    <>
      <PageTop name="会社概要" en="Company" image={office} anchors={[['message', '代表メッセージ'], ['profile', '会社概要'], ['history', '沿革'], ['group', 'グループ会社'], ['partner', 'パートナー会社']]} />
      <section className="sec" id="message"><div className="wrap"><Title en="Message">代表メッセージ</Title>
        <div className="letter rv" style={{ marginTop: 48 }} tabIndex={0} role="region" aria-label="代表メッセージ（横にスクロールできます）">
          <p className="hd">技術を、世界へ。<br />人を、世界へ。</p>
          <p>CLAP-N-CLANKは、世界に挑戦する技術と人を応援する会社です。</p>
          <p>私はこれまで<span style={{ textCombineUpright: 'all' }}>20</span>年以上、国際標準化の世界で、さまざまな国や企業の人たちと議論し、新しい技術を世界のルールへとつなげる仕事に携わってきました。</p>
          <p>その経験を通じて感じてきたのは、世界に挑戦するために必要なのは、優れた技術や知識だけではないということです。</p>
          <p>自分の考えを持ち、異なる文化や価値観を持つ人たちにそれを伝え、議論し、ときには失敗しながら、また挑戦する。</p>
          <p>そして、人は誰かに「育てられる」のではなく、自ら学び、挑戦し、成長していくものだと私たちは考えています。</p>
          <p>人は、自ら育つ。</p>
          <p>私たちにできることは、その人が自ら考え、挑戦し、経験を重ねていける環境や機会、そして文化をつくることです。</p>
          <p>この考え方は、国際標準化・技術コンサルティング、グローバルな挑戦を支える文化・環境づくり、そしてCan Do Kids &amp; Teensを通じた英語教育事業まで、CLAP-N-CLANKのすべての事業に共通しています。</p>
          <p>対象は、技術であったり、大人であったり、子どもであったりします。<br />しかし、私たちが目指していることは同じです。<br />世界に挑戦するための環境をつくること。</p>
          <p>技術を、世界へ。<br />人を、世界へ。</p>
          <p>CLAP-N-CLANKは、世界に挑戦する技術と人が、自ら一歩を踏み出せる環境をつくり続けます。</p>
          <p className="sg">{COMPANY}<br />代表取締役　高倉 強</p>
        </div></div></section>
      <section className="sec mist" id="profile"><div className="wrap newsgrid"><Title en="Profile">会社概要</Title><dl className="table rv">{profile.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.map((l) => <div key={l}>{l}</div>)}</dd></div>)}</dl></div></section>
      <section className="sec" id="history"><div className="wrap newsgrid"><Title en="History">沿革</Title><ol className="hist">
        <li className="rv"><time dateTime="2019-02">2019年2月</time><b>株式会社CLAP-N-CLANK 設立</b></li>
        <li className="rv"><time dateTime="2023">2023年</time><b>グローバルデリ「3GPPシカゴ会合体験」を開催</b></li>
        <li className="rv"><time dateTime="2026-09">2026年9月</time><b>CDK合同会社をグループ会社化</b><p>子ども向け英語スクール「Can Do Kids &amp; Teens」</p></li></ol></div></section>
      <section className="sec warm" id="group"><div className="wrap split rev"><figure className="wipe rnd" style={{ aspectRatio: '16/10' }}><Image src={kidsClass} alt="ホワイトボードを囲む英語レッスンの様子" sizes="(max-width: 820px) 100vw, 60vw" /></figure>
        <div><Title en="Group company">グループ会社</Title><p className="big rv" style={{ fontSize: 28, marginTop: 24 }}>CDK合同会社</p><p className="rv" style={{ marginTop: 12 }}>子ども向け英語スクール「Can Do Kids &amp; Teens」を運営しています。子どもたちが英語を学ぶだけでなく、自分の言葉で世界に向かって伝え、自ら成長していける環境づくりに取り組んでいます。</p><div className="rv" style={{ marginTop: 30 }}><Btn href={CDK} tone="edu" fill>Can Do Kids &amp; Teens</Btn></div></div></div></section>
      <section className="sec" id="partner"><div className="wrap newsgrid"><Title en="Partner">パートナー会社</Title><div className="rv"><p className="big" style={{ fontSize: 28 }}>TAMUTSU – 田村通信</p><p style={{ margin: '14px 0 30px' }}>国際標準化・技術分野における専門パートナーと連携し、お客様のニーズに応じた柔軟な体制で支援を提供します。</p><Btn href="https://tamutsu.com/">TAMUTSU – 田村通信</Btn></div></div></section>
      <Gate />
    </>
  );
}

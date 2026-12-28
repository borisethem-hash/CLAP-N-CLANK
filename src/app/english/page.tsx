import type { Metadata } from 'next';
import Image from 'next/image';
import type { ReactNode } from 'react';
import logo from '@/assets/img/cdk-logo.webp';
import kidsClass from '@/assets/img/kids-class.webp';
import flash from '@/assets/img/kids-flash.webp';
import letters from '@/assets/img/kids-letters.webp';
import { Gate, NewsRows, PageTop } from '@/components/sections';
import { Btn, delay, Phrases, Title } from '@/components/ui';
import { CDK, faqs, schoolNews, teachers } from '@/lib/data';

export const metadata: Metadata = { title: '子ども向け英語教育 Can Do Kids & Teens', description: 'さいたま市で展開する子ども向け英語スクール「Can Do Kids & Teens」。運営グループとしての教育理念と方針をご紹介します。' };
const trust: { title: string; text: string; icon: ReactNode }[] = [
  { title: '経験豊かなネイティブ講師', text: '経験豊かなネイティブ講師がレッスンを担当します。', icon: <><path d="M10 40c0-9 6-14 14-14s14 5 14 14" /><circle cx="24" cy="14" r="8" /><path d="M42 14c3 3 3 9 0 12" /></> },
  { title: '最大6人の少人数クラス', text: '最大6人までの少人数制で丁寧な指導を実現。', icon: <><circle cx="16" cy="18" r="6" /><circle cx="36" cy="18" r="6" /><path d="M5 40c0-8 5-12 11-12s10 4 10 12c0-8 4-12 10-12s11 4 11 12" /></> },
  { title: 'オリジナル教材', text: 'イソップ童話をベースに、語彙・読解・会話・作文の力をバランスよく育てます。', icon: <path d="M26 14c-5-5-13-5-20-3v29c7-2 15-2 20 3 5-5 13-5 20-3V11c-7-2-15-2-20 3zM26 14v29" /> },
  { title: '保護者向けの参観', text: '毎年12月には、学年に応じた発表スタイルで保護者向けの参観を実施。', icon: <><path d="M8 10h36v24H28L18 44V34H8z" /><path d="M17 19h18M17 26h11" /></> },
];
const plain = { background: 'none' };

export default function English() {
  return (
    <>
      <PageTop edu name="子ども向け英語教育" en="Global Learning" image={kidsClass} alt="ホワイトボードの前の先生と、椅子に座って話を聞く子どもたち" title={<Phrases of={['自分の言葉で', '世界に伝える力を。']} />} sub="英語を学ぶだけでなく、自分の言葉で世界に伝える力を育てます。" anchors={[['idea', '教育理念'], ['trust', '安心の体制'], ['teachers', '講師紹介'], ['duty', '運営と責任'], ['faq', 'よくある質問']]} />
      <section className="sec" id="idea"><div className="wrap split rev">
        <div className="split" style={{ gap: 16, gridTemplateColumns: '1fr 1fr', alignItems: 'end' }}>
          <figure className="wipe rnd" style={{ aspectRatio: '3/4' }}><Image src={letters} alt="色とりどりのアルファベットと教材" sizes="(max-width: 820px) 60vw, 40vw" /></figure>
          <figure className="wipe rnd" style={{ aspectRatio: '3/4', marginBottom: -48, ...delay(2) }}><Image src={flash} alt="絵カードを持つ子どもの手" sizes="(max-width: 820px) 60vw, 40vw" /></figure>
        </div>
        <div className="edu" style={plain}><Title en="Philosophy"><Phrases of={['英語を学ぶこと', 'だけでは', 'ありません。']} /></Title><div className="prose rv" style={{ marginTop: 26 }}><p>Can Do Kids &amp; Teensは、さいたま市で展開する子ども向け英語スクールです。</p><p>私たちが目指しているのは、英語を学ぶことだけではありません。子どもたちが英語を使って自分の考えや想いを伝え、世界に向かって挑戦し、その経験を通じて自ら成長していける環境をつくることです。</p></div></div>
      </div></section>
      <section className="sec warm" id="trust"><div className="wrap"><Title en="Safe and warm" lead="Can Do Kids & Teensでは子どもたちが自信を持って発信できるよう、質の高いレッスンと温かなサポート体制を整えています。"><Phrases of={['安心して、', '一歩を踏み出せる教室に。']} /></Title>
        <ul className="trust">{trust.map((t, i) => <li className="rv" style={delay(i)} key={t.title}><svg viewBox="0 0 52 52" aria-hidden="true">{t.icon}</svg><b>{t.title}</b><p>{t.text}</p></li>)}</ul></div></section>
      <section className="sec edu" style={plain} id="teachers"><div className="wrap"><Title en="Teachers">講師紹介</Title>
        <ul className="tchr">{teachers.map((t, i) => <li className="rv" style={delay(i % 4)} key={t.name}><figure className="wipe"><Image src={t.image} alt={`${t.name}先生`} sizes="(max-width: 820px) 50vw, 300px" /></figure><b>{t.name}</b><p className="o">出身：{t.from}</p><p>{t.text}</p></li>)}</ul></div></section>
      <section className="sec mist" id="duty"><div className="wrap split"><figure className="wipe rnd" style={{ background: '#fff', padding: 24 }}><Image src={logo} alt="Can Do Kids English School、Can Do Teens English School のロゴ" sizes="(max-width: 820px) 90vw, 40vw" /></figure>
        <div><Title en="Our responsibility"><Phrases of={['運営するグループ会社と、', '私たちの考え方']} /></Title><div className="prose rv" style={{ marginTop: 26 }}><p>「Can Do Kids &amp; Teens」は、グループ会社のCDK合同会社が運営しています。子どもたちが英語を学ぶだけでなく、自分の言葉で世界に向かって伝え、自ら成長していける環境づくりに取り組んでいます。</p><p>人は誰かに「育てられる」のではなく、自ら学び、挑戦し、成長していくものだと私たちは考えています。</p></div><div className="rv" style={{ marginTop: 34 }}><Btn href="/company#message">代表メッセージを読む</Btn></div></div></div></section>
      <section className="sec warm" id="faq"><div className="wrap split" style={{ alignItems: 'start' }}>
        <div><Title en="FAQ">よくある質問</Title><div className="rv" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, marginTop: 32 }}><Btn href={CDK} tone="edu" fill>教室の公式サイト</Btn><Btn href="https://forms.gle/cqXA5dHVenGaep9P6" tone="edu">保護者説明会に申し込む</Btn></div></div>
        <div className="rv">{faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></div></section>
      <section className="sec edu" style={plain}><div className="wrap newsgrid"><Title en="School news">教室からのお知らせ</Title><NewsRows items={schoolNews} /></div></section>
      <Gate />
    </>
  );
}

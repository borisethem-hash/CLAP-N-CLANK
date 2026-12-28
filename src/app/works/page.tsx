import type { Metadata } from 'next';
import Image from 'next/image';
import desk from '@/assets/img/desk.webp';
import tatami from '@/assets/img/kids-tatami.webp';
import { FilteredCases } from '@/components/Filtered';
import { Gate, NewsRows, PageTop } from '@/components/sections';
import { Btn, Phrases, Title } from '@/components/ui';
import { CDK, insights } from '@/lib/data';

export const metadata: Metadata = { title: '実績・取り組み', description: '国際標準化活動の支援、グローバル人材育成プログラムなど、CLAP-N-CLANKの事例をご紹介します。' };
const years = ['1年目：英語で自己紹介と歌', '2年目：物語をパネルシアターで発表', '3年目以降：5分間の英語スピーチに挑戦'];

export default function Works() {
  return (
    <>
      <PageTop name="実績・取り組み" en="Case Study" image={desk} sub="国際的な共創活動支援と文化創りの事例をご紹介します。" anchors={[['list', '事例紹介'], ['edu', '教育活動'], ['insight', '専門的な知見']]} />
      <section className="sec mist" id="list"><div className="wrap"><Title en="Case Study">事例紹介</Title><FilteredCases /></div></section>
      <section className="sec edu" id="edu"><div className="wrap split rev"><figure className="wipe rnd" style={{ aspectRatio: '4/3' }}><Image src={tatami} alt="畳の教室で輪になって学ぶ子どもたち" sizes="(max-width: 820px) 100vw, 60vw" /></figure>
        <div><Title en="Education"><Phrases of={['英語を通して', '「発言力」をのばす']} /></Title><div className="prose rv" style={{ marginTop: 26 }}><p>小学生から高校生まで、一人ひとりの「伝える力」を大切にしています。毎年12月には、学年に応じた発表スタイルで保護者向けの参観を実施。</p></div>
          <ol className="steps rv">{years.map((t, i) => <li key={t}><span style={{ background: 'var(--coral-d)' }}>{i + 1}</span><p>{t}</p></li>)}</ol><div className="btns rv"><Btn href={`${CDK}/blog/presentations`} tone="edu">２０２５年の発表会を見る</Btn></div></div></div></section>
      <section className="sec" id="insight"><div className="wrap newsgrid"><Title en="Insight">専門的な知見</Title><NewsRows items={insights} /></div></section>
      <Gate />
    </>
  );
}

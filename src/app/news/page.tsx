import type { Metadata } from 'next';
import desk from '@/assets/img/desk.webp';
import { FilteredNews } from '@/components/Filtered';
import { Gate, NewsRows, PageTop } from '@/components/sections';
import { Phrases, Title } from '@/components/ui';
import { schoolNews } from '@/lib/data';

export const metadata: Metadata = { title: 'お知らせ', description: 'CLAP-N-CLANKの事業活動、国際会合の出張記、教室からのお知らせを掲載しています。' };
export default function NewsPage() {
  return (
    <>
      <PageTop name="お知らせ" en="News" image={desk} anchors={[['company-news', 'お知らせ・ブログ'], ['school-news', '教室からのお知らせ']]} />
      <section className="sec" id="company-news"><div className="wrap"><Title en="News & blog">お知らせ・ブログ</Title><FilteredNews /></div></section>
      <section className="sec edu" id="school-news"><div className="wrap newsgrid"><Title en="Can Do Kids & Teens"><Phrases of={['教室からの', 'お知らせ']} /></Title><NewsRows items={schoolNews} /></div></section>
      <Gate />
    </>
  );
}

import type { Metadata } from 'next';
import office from '@/assets/img/office.webp';
import ContactForm from '@/components/ContactForm';
import { PageTop } from '@/components/sections';
import { Phrases, Title } from '@/components/ui';

export const metadata: Metadata = { title: 'お問い合わせ', description: 'お仕事のご相談・ご依頼、教室や教育方針に関するお問い合わせはこちらから。' };
const policy = ['個人情報を取得する際には、その利用目的を明確にし、利用目的の達成に必要な範囲内で取り扱います。個人情報の利用や提供を行う際も事前に明らかにした目的の範囲内でのみ利用及び提供いたします。', '取得した個人情報を安全かつ正確に管理し、個人情報の漏洩や滅失または棄損等を防止するため、合理的な対策を講じるとともに、是正に努めます。', '個人情報保護の取り扱いに関する法令・国が定める指針及びその他規範を遵守します。', '個人情報保護に関する苦情及びご相談に対する窓口を設け、適切に対応いたします。'];

export default function Contact() {
  return (
    <>
      <PageTop name="お問い合わせ" en="Contact Us" image={office} sub="お仕事のご相談・ご依頼など、お気軽にお問合せください。" anchors={[['contact', 'お問い合わせ'], ['privacy', 'プライバシーポリシー']]} />
      <section className="sec" id="contact"><div className="wrap" style={{ maxWidth: 820 }}><ContactForm /></div></section>
      <section className="sec mist" id="privacy"><div className="wrap newsgrid"><Title en="Privacy policy"><Phrases of={['プライバシー', 'ポリシー']} /></Title><div className="rv"><p>株式会社CLAP-N-CLANKは、事業目的である国際化ツールを活用したイノベーション支援や国際標準化活動支援サービスやグローバル人材育成サービスをお客様に提供しています。</p><ol className="steps">{policy.map((t, i) => <li key={t}><span>{i + 1}</span><p>{t}</p></li>)}</ol></div></div></section>
    </>
  );
}

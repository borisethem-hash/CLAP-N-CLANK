import type { Metadata, Viewport } from 'next';
import { Inter, Noto_Sans_JP, Noto_Serif_JP } from 'next/font/google';
import type { ReactNode } from 'react';
import Curtain from '@/components/Curtain';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import SideTabs from '@/components/SideTabs';
import { COMPANY } from '@/lib/data';
import './globals.css';

// 日本語フォントは容量が大きいため preload せず、必要な文字の分だけ読み込む
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const sans = Noto_Sans_JP({ variable: '--font-sans', display: 'swap', preload: false });
const serif = Noto_Serif_JP({ variable: '--font-serif', display: 'swap', preload: false });

export const metadata: Metadata = {
  title: { default: `${COMPANY}｜技術を、世界へ。人を、世界へ。`, template: `%s｜${COMPANY}` },
  description: '株式会社CLAP-N-CLANKは国際標準化活動や国際業界団体での活動を通じて、企業及び社会の世界的発展に貢献するグローバル・コミュニケーション・ファームです。',
  openGraph: { type: 'website', locale: 'ja_JP', siteName: COMPANY },
  robots: { index: false, follow: false }, // 提案用デザインのため検索対象外。公開時に削除
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#070f26' };

const org = { '@context': 'https://schema.org', '@type': 'Organization', name: COMPANY, url: 'https://clapnclank.com/', foundingDate: '2019-02' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" className={`${inter.variable} ${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <body>
        {/* JSが使えるときだけ「表示前は隠す」スタイルを有効にする */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <a className="skip" href="#main">本文へ移動</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SideTabs />
        <Curtain />
      </body>
    </html>
  );
}

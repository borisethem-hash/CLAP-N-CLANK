import type { StaticImageData } from 'next/image';
import conference from '@/assets/img/conference.webp';
import boardroom from '@/assets/img/boardroom.webp';
import kidsClass from '@/assets/img/kids-class.webp';
import mathieu from '@/assets/img/t-mathieu.webp';
import aaran from '@/assets/img/t-aaran.webp';
import dan from '@/assets/img/t-dan.webp';
import stephen from '@/assets/img/t-stephen.webp';
import andi from '@/assets/img/t-andi.webp';

export const COMPANY = '株式会社CLAP-N-CLANK';
export const CDK = 'https://www.candokids.jp';

/* ---------- 事業 ---------- */
export type Business = { href: string; en: string; title: string; text: string; image: StaticImageData; alt: string };
export const businesses: [Business, Business, Business] = [
  { href: '/standardization', en: 'Standardization & Technology', title: '国際標準化・技術コンサルティング', text: '3GPP・ITU-T等の標準化戦略、技術提案から、国際会合での技術交渉等一貫して支援します。', image: conference, alt: '国際会議の会場' },
  { href: '/culture', en: 'Culture for Global Challenge', title: 'グローバルな挑戦を支える文化・環境づくり', text: '一人ひとりが自ら挑戦し、学び、成長できる環境と文化をつくります。', image: boardroom, alt: '会議室の長いテーブルと椅子' },
  { href: '/english', en: 'Global Learning', title: 'Can Do Kids & Teens', text: '英語を学ぶだけでなく、自分の言葉で世界に伝える力を育てます。', image: kidsClass, alt: 'ホワイトボードを囲む英語レッスンの様子' },
];

/* ---------- 事例 ---------- */
export const caseTags = ['国際的な共創活動支援', '文化創り'] as const;
export type Case = { client: string; tag: (typeof caseTags)[number]; text: string[]; href?: string };
const [CO, CU] = caseTags;
export const cases: Case[] = [
  { client: '大手通信事業者', tag: CO, text: ['国際標準化活動(3GPP)を通じて次世代ネットワークの開発支援'], href: '/standardization#case1' },
  { client: '大手通信系ベンダ', tag: CO, text: ['知的財産と国際標準化を連動させた規格特許化活動を通じて、対象技術分野におけるリーダーシップの確立及び事業売り上げへの貢献'], href: '/standardization#case2' },
  { client: '大手通信系ベンダ', tag: CO, text: ['現状のICT技術の限界を超えた新たな情報通信基盤の策定を目指している国際フォーラムでの動向把握'] },
  { client: 'グローバルデリ', tag: CU, text: ['学生に、リアルな国際活動体験を通じて、世界のなかでの自分について知る機会を提供', '今自分が世界の一員として何ができるのか、何をすべきか、を考えるきっかけを提供'], href: '/culture#case4' },
  { client: '大手通信系ベンダ', tag: CO, text: ['知的財産と国際標準化を連動させた規格特許化活動を支援する国際標準化エキスパートリソースの提供'] },
  { client: '大手通信事業者', tag: CU, text: ['国際標準化活動に関する座学及び模擬会合で構成される３～６か月のグローバル人材育成プログラム', 'カリキュラム開発及び実施（講師等）'], href: '/culture#case3' },
  { client: '国内標準化団体', tag: CO, text: ['ITU-T SG20 Internet of things (IoT) and smart cities and communities (SC&C)', '活動支援 e.g., 分析、会合対応'] },
];

/* ---------- お知らせ ---------- */
export type News = { date: string; tag: 'お知らせ' | 'ブログ' | '教室'; title: string; href: string };
const note = (id: string) => `https://note.com/clapnclank/n/${id}`;
export const news: News[] = [
  { date: '2026-09-06', tag: 'お知らせ', title: 'CDK合同会社のグループ会社化について', href: note('n40e246c55430') },
  { date: '2026-09-01', tag: 'ブログ', title: 'プラハ出張であらためて感じた「世界とつながる」ということ', href: note('n9485838e93f3') },
  { date: '2026-04-20', tag: 'ブログ', title: '仕事でマルタへ。「普通」が違う街、バレッタ', href: note('n92ce11de35c3') },
  { date: '2025-11-25', tag: 'ブログ', title: '仕事でダラスへ。知らない場所を歩いてみる', href: note('n75d9d936dd93') },
  { date: '2025-05-31', tag: 'ブログ', title: '"スコープ外”の一言に、飲み込まれた悔しさ｜本音と建て前', href: note('n93fe93cef657') },
  { date: '2024-08-03', tag: 'ブログ', title: '『グローバルデリ・アカデミア（実践的なグローバル体験）』in シカゴ｜世界に挑戦する学生をアテンドしてきました！', href: note('nd47bc74ed29f') },
  { date: '2024-06-16', tag: 'ブログ', title: '国際的な環境で自分を再発見する方法', href: note('nfed0cc73a6f8') },
  { date: '2024-05-15', tag: 'ブログ', title: '国際標準化の未来：3GPPにおけるグローバル企業と日本勢の貢献状況', href: note('n0657a524ee0b') },
  { date: '2024-04-13', tag: 'ブログ', title: '英語が苦手でも大丈夫！国際活動で成功するための戦術とは？｜国際活動という文脈での英語', href: note('n3d8e779a9104') },
];
/** グローバルデリの活動記事 */
export const deliReport = note('nd47bc74ed29f');
/** 専門的な知見として紹介する記事 */
export const insights = ['n0657a524ee0b', 'n3d8e779a9104', 'n93fe93cef657', 'nfed0cc73a6f8'].map((id) => news.find((n) => n.href === note(id))!);
export const schoolNews: News[] = [
  { date: '2026-12-22', tag: '教室', title: '2027年度 新規生募集！保護者説明会のご案内', href: `${CDK}/blog/2027-newstudents` },
  { date: '2026-06-03', tag: '教室', title: '２０２６年度も好スタートを切りました！', href: `${CDK}/blog/lesson-start` },
  { date: '2026-01-07', tag: '教室', title: '２０２５年の発表会', href: `${CDK}/blog/presentations` },
];

/* ---------- 教室 ---------- */
export const teachers = [
  { name: 'Mathieu', image: mathieu, from: 'カナダのモントリオール', text: '英語とフランス語のネイティブ。10年以上の英語教育の経験があり、韓国での指導やベトナムでの管理職経験を経て来日。' },
  { name: 'Aaran', image: aaran, from: 'イギリスのイングランド北部', text: '日本の中学校で3年以上、英会話教室で4年以上指導経験。幅広い年代への教育に携わる。' },
  { name: 'Dan', image: dan, from: 'アメリカのペンシルベニア州', text: '日本在住12年。英会話スクールで長年英語指導に従事。' },
  { name: 'Stephen', image: stephen, from: 'アメリカ', text: '日本滞在10年。' },
  { name: 'Andi', image: andi, from: 'アメリカフロリダ州', text: '在日5年以上の英会話講師。教育学修士号を取得。' },
];
export const faqs = [
  { q: '先生は1年を通じて同じですか？', a: '当校では同じ先生に長く教えられることが重要だと考え、基本的には毎週の授業同じ先生が担当しています。年度末に先生の都合、または生徒のご希望により、担当が変わる場合があります。' },
  { q: '欠席した場合、振替はありますか？', a: '欠席された場合は予約制の「勉強会」にご出席ください。「勉強会」では欠席されたレッスンの内容や宿題を説明し、遅れが出ないように学習をサポートいたします。' },
  { q: '生徒の進捗状況はどうやって確認しますか？', a: '年に1回、60分の予約制プライベートレッスンを実施しています。普段の授業で使用している教材内容を一対一で確認しながら、理解度のチェックや復習を行います。' },
  { q: '帰国子女に合ったクラスはありますか？', a: '帰国子女のお子様にも合ったクラスをご用意しております。まずはお気軽にお問い合わせください。' },
];

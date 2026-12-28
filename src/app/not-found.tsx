import type { Metadata } from 'next';
import desk from '@/assets/img/desk.webp';
import { PageTop } from '@/components/sections';
import { Btn } from '@/components/ui';

export const metadata: Metadata = { title: 'ページが見つかりません' };
export default function NotFound() {
  return <><PageTop name="ページが見つかりません" en="Not found" image={desk} /><section className="sec"><div className="wrap"><p style={{ marginBottom: 32 }}>お探しのページは、移動または削除された可能性があります。</p><Btn href="/">トップページへ</Btn></div></section></>;
}

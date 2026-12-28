import type { ReactNode } from 'react';
import Motion from '@/components/Motion';

/** template はページ遷移ごとに作り直されるため、表示アニメーションもページごとに起動する */
export default function Template({ children }: { children: ReactNode }) {
  return <>{children}<Motion /></>;
}

'use client';
import { useState } from 'react';
import { cases, caseTags, news } from '@/lib/data';
import { CaseCard, NewsRows } from './sections';

function Tabs({ label, options, value, onChange }: { label: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {['', ...options].map((o) => <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}>{o || 'すべて'}</button>)}
    </div>
  );
}
export function FilteredCases() {
  const [tag, setTag] = useState('');
  return <><Tabs label="事例の絞り込み" options={caseTags} value={tag} onChange={setTag} /><div className="grid3">{cases.filter((c) => !tag || c.tag === tag).map((c) => <CaseCard key={c.text[0]} item={c} />)}</div></>;
}
export function FilteredNews() {
  const [tag, setTag] = useState('');
  return <><Tabs label="お知らせの絞り込み" options={['お知らせ', 'ブログ']} value={tag} onChange={setTag} /><div style={{ marginTop: 36 }}><NewsRows items={news.filter((n) => !tag || n.tag === tag)} /></div></>;
}

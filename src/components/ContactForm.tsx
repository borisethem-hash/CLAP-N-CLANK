'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Arrow } from './ui';

type Kind = 'business' | 'parent';
const topics: Record<Kind, string[]> = {
  business: ['国際標準化・技術コンサルティング', 'グローバルな挑戦を支える文化・環境づくり', '協業・パートナーシップ', 'その他'],
  parent: ['教室・レッスンについて', '保護者説明会について', '教育方針について', 'その他'],
};
const kinds: { value: Kind; label: string; note: string }[] = [
  { value: 'business', label: '法人のお客様', note: 'お仕事のご相談・ご依頼' },
  { value: 'parent', label: '保護者の皆様', note: '教室・教育方針について' },
];
type Field = 'name' | 'mail' | 'body' | 'ok';
const order: Field[] = ['name', 'mail', 'body', 'ok'];

/** デザイン確認用。送信処理は未接続（送信先が決まり次第、Server Action か API へ接続する） */
export default function ContactForm() {
  const [kind, setKind] = useState<Kind>('business');
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [done, setDone] = useState(false);
  const thanks = useRef<HTMLDivElement>(null);

  // /contact#parent から来た方には「保護者の皆様」を選んだ状態で開く
  useEffect(() => {
    const read = () => { if (location.hash === '#parent') setKind('parent'); else if (location.hash === '#business') setKind('business'); };
    read();
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);
  useEffect(() => { if (done) thanks.current?.focus(); }, [done]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, next: Partial<Record<Field, boolean>> = {};
    for (const f of order) {
      const el = form.elements.namedItem(f) as HTMLInputElement;
      if (el.type === 'checkbox' ? !el.checked : !el.value.trim() || !el.checkValidity()) next[f] = true;
    }
    setErrors(next);
    const first = order.find((f) => next[f]);
    if (first) (form.elements.namedItem(first) as HTMLElement).focus(); else setDone(true);
  };
  const need = (f: Field) => ({ id: `f-${f}`, name: f, required: true, 'aria-invalid': !!errors[f], 'aria-describedby': `f-${f}-e` });
  const error = (f: Field, text: string) => <p className="err" id={`f-${f}-e`} hidden={!errors[f]}>{text}</p>;

  if (done) return <div className="done" ref={thanks} tabIndex={-1}><h2>お問い合わせありがとうございます。</h2><p style={{ marginTop: 12 }}>送信完了画面のデザイン見本です。入力内容は送信・保存されていません。</p></div>;
  return (
    <form onSubmit={submit} noValidate>
      <fieldset className="kinds"><legend>どちらのお問い合わせですか</legend>
        {kinds.map((k) => <label key={k.value} htmlFor={`k-${k.value}`}><input type="radio" name="kind" id={`k-${k.value}`} value={k.value} checked={kind === k.value} onChange={() => setKind(k.value)} /><b>{k.label}</b><small>{k.note}</small></label>)}
      </fieldset>
      <div className="fld"><label htmlFor="f-topic">お問い合わせの内容</label><select id="f-topic" name="topic" key={kind}>{topics[kind].map((t) => <option key={t}>{t}</option>)}</select></div>
      {kind === 'business' && <div className="fld"><label htmlFor="f-org">会社名</label><input id="f-org" name="org" autoComplete="organization" /></div>}
      <div className="fld"><label htmlFor="f-name">お名前<small>必須</small></label><input {...need('name')} autoComplete="name" />{error('name', 'お名前をご確認ください。')}</div>
      <div className="fld"><label htmlFor="f-mail">メールアドレス<small>必須</small></label><input {...need('mail')} type="email" autoComplete="email" />{error('mail', 'メールアドレスをご確認ください。')}</div>
      <div className="fld"><label htmlFor="f-body">ご相談内容<small>必須</small></label><textarea {...need('body')} rows={7} />{error('body', 'ご相談内容をご確認ください。')}</div>
      <div className="agree"><input type="checkbox" {...need('ok')} /><div><label htmlFor="f-ok"><a href="#privacy">プライバシーポリシー</a>に同意する<small>必須</small></label>{error('ok', '同意のうえお進みください。')}</div></div>
      <button className="btn f" type="submit">送信する<Arrow /></button>
    </form>
  );
}

# CLAP-N-CLANK コーポレートサイト（Next.js）

Next.js 16（App Router）/ React 19 / TypeScript。外部のUI・アニメーションライブラリは不使用。

```
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
npm run typecheck
```

| 変更したい内容 | ファイル |
| --- | --- |
| 事業・事例・お知らせ・講師・FAQ | `src/lib/data.ts` |
| 各ページの文章 | `src/app/**/page.tsx` |
| 色・余白・動きの共通値 | `src/app/globals.css` 冒頭の `:root` |
| トップの粒子シーン | `src/lib/scene.ts` |
| スクロール連動の動き | `src/components/Motion.tsx` |
| ページ遷移の幕 | `src/components/Curtain.tsx` |

## 公開前に必要な作業
- `src/app/layout.tsx` の `robots`（検索対象外の設定）を削除する
- `src/components/ContactForm.tsx` に送信処理を接続する（現在は見本で、送信されません）

親フォルダー名に `&` が含まれるとWindowsで `next` コマンドが動かないため、`package.json` ではnode経由で起動しています。

# amatatu slides

https://slides.amatatu.com — PDF スライドのホスティング。

Astro (静的生成) + PDF.js ビューア + Cloudflare Workers (静的アセット)。

## スライドを追加する

```sh
npm run add -- ~/Downloads/発表.pdf my-talk "発表タイトル"
# → decks/2026-11-27-my-talk.pdf と .yaml ができるので、yaml を埋めて push
```

手で `decks/` に PDF (+ 任意の yaml) を置いても OK。書式は [decks/README.md](decks/README.md)。

## 機能

- 一覧ページ (1 ページ目のサムネイルをビルド時に自動生成)
- スライドページ `/<slug>/`
  - ← → / Space / j k / Home End、クリック (左 1/3 で戻る)、スワイプ、シークバー
  - `f` で全画面 (iPhone は疑似全画面)
  - `#page=5` でページ指定リンク
  - PDF ダウンロード、X シェア、埋め込みコードのコピー
  - OGP 画像 = サムネイル
- 埋め込み用 `/embed/<slug>/` (ブログに iframe で貼れる)
- 日本語 PDF 用の CMap 同梱、ライト / ダーク対応

## 開発

```sh
npm install
npm run dev       # http://localhost:4321
npm run preview   # ビルドして wrangler dev で本番同等に確認
npm run deploy    # ビルドして Cloudflare にデプロイ
```

`scripts/prepare.mjs` がビルド前に `decks/` を読み、`public/pdf/`・`public/thumbs/`・`src/data/decks.json` を生成します (いずれも git 管理外)。

## デプロイ

`wrangler.jsonc` の `routes` で `slides.amatatu.com` をカスタムドメインとして Worker `amatatu-slides` に割り当てます (amatatu.com ゾーン上に DNS レコードは自動作成)。

どちらか一方で:

- **GitHub Actions**: リポジトリの Secrets に `CLOUDFLARE_API_TOKEN` (テンプレート「Edit Cloudflare Workers」で作成) を登録 → main に push で自動デプロイ
- **Cloudflare Workers Builds**: ダッシュボードで Worker にこのリポジトリを接続。Build command `npm run build`、Deploy command `npx wrangler deploy`

# Intern Journal

インターンシップ・企業説明会に参加した記録を残し、後から振り返るための個人用Webアプリです。

## 特徴

- ログイン機能・バックエンドなし。すべてのデータはブラウザの `localStorage` に保存されます
- Next.js の静的書き出し（`output: "export"`）で構成され、GitHub Pages でホスティングできます
- ダッシュボード / 記録作成 / 一覧（検索・フィルター・ソート） / 詳細の4画面
- ライト・ダークモード対応

## 技術構成

- Next.js (App Router) / TypeScript / Tailwind CSS

## セットアップ

```bash
npm install
npm run dev
```

http://localhost:3000 で確認できます。

## ビルド（静的書き出し）

```bash
npm run build
```

`out/` ディレクトリに静的ファイルが出力されます。

## GitHub Pages への公開

`.github/workflows/deploy.yml` により、`main` ブランチへの push で自動的にビルド・デプロイされます。

リポジトリの Settings → Pages → Source を **GitHub Actions** に設定してください。

公開URL: `https://<GitHubユーザー名>.github.io/intern-journal/`

## データについて

すべての記録はブラウザの `localStorage` に保存されます。別の端末・ブラウザとはデータは共有されません。ブラウザのデータを消去すると記録も失われるため、必要に応じてバックアップを検討してください。

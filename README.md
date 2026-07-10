# Intern Journal

インターン・企業説明会などの参加記録を残し、あとから振り返るためのWebアプリです。

- ダッシュボード(参加企業数・参加回数・平均志望度・最近の記録)
- 記録作成/編集(企業名・業界・開催日・開催形式・内容・4項目の企業評価・自由メモ)
- 一覧(企業名検索・業界/開催形式フィルター・並び替え)
- 詳細表示

## 技術構成

- Next.js (App Router) / TypeScript — **静的エクスポート**(サーバーなし)
- Tailwind CSS(ダークモード対応)
- Supabase(Auth + Postgres, Row Level Security) — **ブラウザから直接呼び出す**構成
- GitHub Pages でホスティング(GitHub Actions で自動デプロイ)

internship-manager と同様に「サーバーを持たない・GitHub Pagesで公開する」方針に合わせているため、
Next.js の Server Actions やミドルウェアは使わず、認証・データ取得はすべてブラウザ上の
Supabaseクライアント(`src/lib/supabase/client.ts`)から行っています。ページ内の動的な部分
(`/journals/detail`, `/journals/edit`)はファイルベースの動的ルート(`[id]`)ではなく、
クエリパラメータ(`?id=...`)で表現しています。これは静的エクスポートでは実行時に生成される
IDをビルド時に解決できないためです。

## セットアップ

### 1. Supabaseプロジェクトを作成

1. [supabase.com](https://supabase.com) で新しいプロジェクトを作成
2. `supabase/schema.sql` の内容を SQL Editor で実行し、テーブル(`companies` / `journals`)とRLSポリシーを作成
3. **Authentication > Providers > Email** で Email 認証が有効になっていることを確認
   - 開発中にメール確認をスキップしたい場合は **Authentication > Settings** の `Confirm email` をオフにしてください(オンのままだと登録後に確認メールのリンクを踏むまでログインできません)

### 2. 環境変数を設定(ローカル開発用)

`.env.local.example` を `.env.local` にコピーし、Supabase の **Project Settings > API** から値を入力してください。

```bash
cp .env.local.example .env.local
```

| 変数 | 説明 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon public キー |
| `NEXT_PUBLIC_SITE_URL` | サインアップ時の確認メールのリダイレクト先(本番では公開URLに変更) |

### 3. 依存関係のインストールと起動

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開くとダッシュボードへリダイレクトされ、
未ログインなら自動的に `/login` に移動します。新規登録後、ダッシュボードが利用できます。

## GitHub Pages への公開

`.github/workflows/deploy.yml` が `main` ブランチへの push をトリガーに自動ビルド・公開します。

1. GitHubリポジトリの **Settings > Pages > Build and deployment > Source** を
   **GitHub Actions** に設定(初回のみ手動設定が必要)
2. **Settings > Secrets and variables > Actions** に以下を登録
   - `NEXT_PUBLIC_SUPABASE_URL`(Secret)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`(Secret)
   - `NEXT_PUBLIC_SITE_URL`(Variable, 例: `https://<user>.github.io/intern-journal/`)
3. `main` に push すると自動でビルド・公開されます(数十秒〜1分程度)

`next.config.ts` は `GITHUB_PAGES=true` のときだけ `basePath`/`assetPrefix` に
`/intern-journal` を付与します(ローカルの `npm run build` では付与されません)。
リポジトリ名を変えた場合は `next.config.ts` 内の `repoName` も合わせて変更してください。

## ディレクトリ構成(抜粋)

```
src/
  app/
    (auth)/login, signup        # 未ログイン時の画面(クライアントコンポーネント)
    (app)/dashboard, journals   # ログイン後の画面(サイドバー付きレイアウト)
      journals/new               # 記録作成
      journals/detail?id=...     # 記録詳細(クエリパラメータでID指定)
      journals/edit?id=...       # 記録編集
  components/
    ui/        # Button, Input, Card などの共通パーツ
    layout/    # サイドバー・モバイルナビ・テーマ切替・ログアウト
    journal/   # 記録フォーム・カード・星評価・検索フィルター
    dashboard/ # KPIカード
  lib/
    supabase/client.ts # ブラウザ用 Supabase クライアント(唯一のデータアクセス経路)
    auth/auth-provider.tsx # ログイン状態を全体に配信する Context
    actions/   # 認証・記録CRUDを行うクライアント関数(Server Actionsではない)
  types/       # DBの型定義
supabase/
  schema.sql   # テーブル定義・RLSポリシー
.github/workflows/deploy.yml # GitHub Pages 自動デプロイ
```

## データベース設計

### `companies`

| カラム | 型 | 説明 |
| --- | --- | --- |
| id | uuid | PK |
| user_id | uuid | 所有ユーザー(auth.users) |
| name | text | 企業名 |
| industry | text | 業界(自由入力) |

### `journals`

| カラム | 型 | 説明 |
| --- | --- | --- |
| id | uuid | PK |
| user_id | uuid | 所有ユーザー |
| company_id | uuid | `companies` への外部キー |
| event_date | date | 開催日 |
| format | text | `online` \| `offline` |
| content_summary / learnings / impression | text | 実施内容・学んだこと・印象に残ったこと |
| aspiration_level / culture_level / job_interest_level / growth_env_level | smallint(1〜5) | 志望度・社風・業務内容・成長環境 |
| free_memo | text | 自由メモ |

両テーブルとも Row Level Security が有効で、`auth.uid() = user_id` の行のみ読み書きできます
(認証・アクセス制御はすべてSupabase側のRLSに委ねており、サーバー側での検証は行いません)。
企業は記録作成時に企業名で自動的に検索/新規作成(upsert)されます。

## 既知の注意点

- ログイン保護はサーバーミドルウェアではなく、クライアント側(`(app)/layout.tsx` 内の
  `useAuth` フック)で行っています。初回読み込み時に一瞬「読み込み中...」が表示されるのはこのためです。
- `output: "export"` のため、Next.js の Server Actions・Route Handler・画像最適化は使用していません。

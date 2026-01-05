# Project Dashboard

複数のプロジェクトの進捗状況を一覧表示・管理するダッシュボードアプリケーション。
プロジェクトマネージャーが担当プロジェクトの状況を俯瞰的に把握できることを目的としています。

## 技術スタック

| カテゴリ | 技術 |
|---------|------|
| フレームワーク | React 19 |
| 言語 | TypeScript |
| ビルドツール | Vite 7 |
| スタイリング | Tailwind CSS v4 (@tailwindcss/vite) |
| 日付操作 | date-fns |
| 状態管理 | React useState (ローカルステート) |

## 機能一覧

- プロジェクト一覧表示（カード形式）
- ステータスフィルター（すべて/未着手/進行中/完了/遅延）
- プロジェクト詳細表示・編集
- 新規プロジェクト作成
- プロジェクト削除（確認ダイアログ付き）

## プロジェクト構成

```
ai-coding-sample-project-dashboard/
├── index.html                 # エントリーポイントHTML
├── package.json               # 依存関係定義
├── vite.config.ts             # Vite設定
├── tsconfig.json              # TypeScript設定（ルート）
├── tsconfig.app.json          # TypeScript設定（アプリ用）
├── tsconfig.node.json         # TypeScript設定（Node用）
├── eslint.config.js           # ESLint設定
├── public/                    # 静的ファイル
│   └── vite.svg
└── src/
    ├── main.tsx               # Reactエントリーポイント
    ├── index.css              # グローバルCSS（Tailwind読み込み）
    ├── App.tsx                # メインアプリケーションコンポーネント
    ├── types/
    │   └── project.ts         # プロジェクト型定義
    ├── data/
    │   └── initialProjects.ts # 初期サンプルデータ
    └── components/
        ├── Header.tsx         # ヘッダーコンポーネント
        ├── StatusFilter.tsx   # ステータスフィルターコンポーネント
        ├── ProjectCard.tsx    # プロジェクトカードコンポーネント
        └── ProjectDialog.tsx  # プロジェクト詳細/新規作成ダイアログ
```

## 開発環境のセットアップ

### 前提条件

- Node.js 18.x 以上
- npm 9.x 以上

### インストール

```bash
# リポジトリをクローン
git clone <repository-url>
cd ai-coding-sample-project-dashboard

# 依存関係をインストール
npm install
```

## 起動手順

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:5173 にアクセスしてください。

### プロダクションビルド

```bash
npm run build
```

ビルド成果物は `dist/` ディレクトリに出力されます。

### ビルド成果物のプレビュー

```bash
npm run preview
```

### 型チェック・リント

```bash
# TypeScript型チェック
npx tsc -b

# ESLintによるコードチェック
npm run lint
```

## 利用可能なnpmスクリプト

| スクリプト | 説明 |
|-----------|------|
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | プロダクションビルドを実行 |
| `npm run preview` | ビルド成果物をプレビュー |
| `npm run lint` | ESLintでコードをチェック |

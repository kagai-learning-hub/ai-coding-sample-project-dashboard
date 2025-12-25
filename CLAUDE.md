# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev      # 開発サーバー起動 (http://localhost:5173)
npm run build    # TypeScript型チェック + プロダクションビルド
npm run lint     # ESLintでコードチェック
npm run preview  # ビルド成果物のプレビュー
```

## Architecture

プロジェクト進捗管理ダッシュボード - React SPAアプリケーション。

**技術スタック**: React 19 + TypeScript + Vite 7 + Tailwind CSS v4 + date-fns

**状態管理**: データベース不使用、React useStateによるローカルステート管理

**データフロー**:
- `App.tsx` が全プロジェクトデータを管理
- 子コンポーネントにprops経由でデータと更新関数を渡す
- 初期データは `src/data/initialProjects.ts` から読み込み

## Coding Rules

### TypeScript
- 型のインポートには `import type` を使用する（verbatimModuleSyntax有効）
- 型定義は `src/types/` に配置
- `any` 禁止、必要時は `unknown` を使用

### Tailwind CSS v4
- Tailwind v4で動作しない色・シャドウは `style` 属性で直接指定する
- カラーコード:
  - Primary: `#4f46e5` (indigo-600)
  - Success: `#22c55e` (green-500)
  - Danger: `#ef4444` (red-500)
  - Background: `#f9fafb` (gray-50)

### 日付
- 表示形式: `yyyy/MM/dd`
- date-fnsの `format` と `parseISO` を使用

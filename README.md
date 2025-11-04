# Todo アプリケーション

Next.js (App Router) と Mantine UI を使用したモダンなTodoアプリケーションです。

## 🚀 デモ

開発サーバーを起動してブラウザで確認できます：

```bash
npm run dev
```

アプリケーションは [http://localhost:3000](http://localhost:3000) で実行されます。

## ✨ 機能

- ✅ **タスク作成**: タイトルと優先度を指定してタスクを作成
- ✅ **タスク一覧表示**: すべてのタスクを見やすい形で一覧表示
- ✅ **タスク編集**: モーダルウィンドウでタスクの詳細を編集
- ✅ **タスク削除**: 確認ダイアログ付きの安全な削除機能
- ✅ **ステータス管理**: 未着手 → 作業中 → 完了の状態管理
- ✅ **フィルタリング**: ステータスと優先度でタスクをフィルタ
- ✅ **ソート機能**: 作成日時、更新日時、優先度、タイトルでソート
- ✅ **レスポンシブデザイン**: デスクトップ・タブレット・スマホ対応

## 🛠️ 技術スタック

### フレームワーク・ライブラリ
- **[Next.js 16](https://nextjs.org/)** - React フレームワーク (App Router)
- **[React 19](https://react.dev/)** - ユーザーインターフェースライブラリ
- **[TypeScript](https://www.typescriptlang.org/)** - 型安全な JavaScript

### UI・スタイリング
- **[Mantine UI v8](https://mantine.dev/)** - モダンな React コンポーネントライブラリ
  - `@mantine/core` - コアコンポーネント
  - `@mantine/hooks` - 便利なフック集
  - `@mantine/form` - フォーム管理
  - `@mantine/modals` - モーダル管理
- **[Tabler Icons](https://tabler-icons.io/)** - 美しいSVGアイコンセット

### 状態管理・データ管理
- **React Context API** - グローバル状態管理
- **React Hooks** - ローカル状態管理 (useState, useMemo, etc.)
- **[UUID](https://www.npmjs.com/package/uuid)** - ユニークID生成

### 開発環境
- **Node.js** - JavaScript ランタイム
- **npm** - パッケージマネージャー
- **ESLint** - コード品質チェック

## 📁 プロジェクト構造

```
nextjs-todo-app/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # ルートレイアウト
│   │   └── page.tsx            # メインページ
│   ├── components/             # Reactコンポーネント
│   │   ├── TaskForm.tsx        # タスク作成フォーム
│   │   ├── TaskItem.tsx        # 個別タスク表示
│   │   └── TaskList.tsx        # タスク一覧・フィルタ
│   ├── contexts/               # React Context
│   │   └── TaskContext.tsx     # タスク状態管理
│   └── types/                  # TypeScript型定義
│       └── task.ts             # Task型
├── package.json                # 依存関係・スクリプト
├── tsconfig.json              # TypeScript設定
├── next.config.js             # Next.js設定
└── README.md                  # このファイル
```

## 🎯 主要なコンポーネント

### TaskProvider (Context)
- グローバルなタスク状態管理
- CRUD操作の提供 (追加・更新・削除・状態変更)

### TaskForm
- 新規タスク作成フォーム
- バリデーション機能付き
- 優先度選択機能

### TaskItem
- 個別タスクの表示・操作
- モーダル編集機能
- ステータス変更・削除機能

### TaskList
- タスク一覧表示
- フィルタリング・ソート機能
- 空状態の適切なハンドリング

## 🚀 セットアップ・実行方法

### 1. リポジトリのクローン
```bash
git clone <repository-url>
cd nextjs-todo-app
```

### 2. 依存関係のインストール
```bash
npm install
```

### 3. 開発サーバーの起動
```bash
npm run dev
```

### 4. ブラウザでアクセス
[http://localhost:3000](http://localhost:3000) を開く

## 📝 利用可能なスクリプト

- `npm run dev` - 開発サーバー起動
- `npm run build` - 本番用ビルド
- `npm run start` - 本番サーバー起動
- `npm run lint` - ESLintによるコード品質チェック

## 🎨 UI/UXの特徴

- **直感的な操作**: ドラッグ&ドロップ不要のシンプルなUI
- **視覚的フィードバック**: 状態と優先度の色分け表示
- **モーダル編集**: 非破壊的な編集エクスペリエンス
- **確認ダイアログ**: 誤削除防止の安全機能
- **リアルタイムフィルタ**: 瞬時の検索・絞り込み
- **レスポンシブ**: あらゆるデバイスサイズに対応

## 🔄 データフロー

1. **TaskProvider**がアプリ全体の状態を管理
2. **TaskForm**で新規タスクを作成
3. **TaskList**で一覧表示・フィルタリング
4. **TaskItem**で個別操作（編集・削除・状態変更）
5. すべての変更は即座にUIに反映

## 🚧 今後の拡張予定

- [ ] LocalStorage/SessionStorageでの永続化
- [ ] データベース連携 (PostgreSQL/MongoDB)
- [ ] ユーザー認証機能
- [ ] タスクの期限設定
- [ ] カテゴリ・タグ機能
- [ ] 検索機能
- [ ] エクスポート機能 (JSON/CSV)
- [ ] ダークモード対応

## 📄 ライセンス

ISC License

## 🤝 コントリビューション

プルリクエストやイシューの報告を歓迎します！

---

**開発者**: Next.js × Mantine UI で構築されたモダンなTodoアプリケーション
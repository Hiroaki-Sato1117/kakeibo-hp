# 本当に貯まる家計簿 - ランディングページ

家計簿アプリ「本当に貯まる家計簿」のApp Store申請用ランディングページです。

## 技術スタック

- **フレームワーク**: Next.js 15 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **フォント**: Noto Sans JP (Google Fonts)
- **ホスティング**: Vercel対応

## ページ構成

| パス | ページ | 説明 |
|------|--------|------|
| `/` | トップページ | ヒーローセクション、3つの特徴、スクリーンショット、CTA |
| `/privacy` | プライバシーポリシー | 個人情報の取り扱いについて |
| `/terms` | 利用規約 | サービス利用に関する規約 |
| `/contact` | お問い合わせ | 問い合わせフォーム |
| `/about` | 運営者情報 | 運営者の詳細情報 |

## セットアップ

### 必要環境

- Node.js 18.17以上
- npm または yarn

### インストール

```bash
# リポジトリをクローン（または展開）
cd hontoni-tamaru-kakeibo

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

開発サーバーが起動したら、ブラウザで http://localhost:3000 にアクセスしてください。

### ビルド

```bash
# プロダクションビルド
npm run build

# ビルドしたアプリを起動
npm run start
```

## Vercelへのデプロイ

### 方法1: Vercel CLIを使用

```bash
# Vercel CLIをインストール（未インストールの場合）
npm install -g vercel

# デプロイ
vercel
```

### 方法2: GitHubリポジトリと連携

1. このプロジェクトをGitHubにプッシュ
2. [Vercel](https://vercel.com)にログイン
3. 「New Project」からGitHubリポジトリをインポート
4. 自動的にデプロイが開始されます

## カスタマイズ

### App Storeリンクの変更

App Storeのリンクは現在仮のリンク（`#`）になっています。
実際のApp StoreリンクをApp Store Connectから取得後、以下のファイルを更新してください：

- `src/app/page.tsx` - ヒーローセクションとCTAセクションのリンク

### お問い合わせフォームの設定

お問い合わせフォームはFormspreeを使用する想定で実装されています。

1. [Formspree](https://formspree.io)でアカウントを作成
2. 新しいフォームを作成し、エンドポイントURLを取得
3. `src/app/contact/page.tsx`の`your-form-id`を実際のフォームIDに置き換え

```typescript
const response = await fetch("https://formspree.io/f/your-form-id", {
```

### スクリーンショットの差し替え

現在、アプリ画面は仮のプレースホルダーで表示されています。
実際のスクリーンショットに差し替える場合：

1. 画像を`public/`ディレクトリに配置
2. `src/app/page.tsx`のスクリーンショットセクションを更新

### カラースキームの変更

カスタムカラーは`src/app/globals.css`で定義されています：

```css
@theme inline {
  --color-primary: #0D9FDB;    /* メインカラー（水色） */
  --color-accent: #FFD700;     /* アクセントカラー（黄色） */
}
```

## ディレクトリ構造

```
hontoni-tamaru-kakeibo/
├── src/
│   ├── app/
│   │   ├── page.tsx          # トップページ
│   │   ├── layout.tsx        # 共通レイアウト
│   │   ├── globals.css       # グローバルスタイル
│   │   ├── privacy/
│   │   │   └── page.tsx      # プライバシーポリシー
│   │   ├── terms/
│   │   │   └── page.tsx      # 利用規約
│   │   ├── contact/
│   │   │   └── page.tsx      # お問い合わせ
│   │   └── about/
│   │       └── page.tsx      # 運営者情報
│   └── components/
│       ├── Header.tsx        # ヘッダーコンポーネント
│       └── Footer.tsx        # フッターコンポーネント
├── public/                   # 静的ファイル
├── package.json
└── README.md
```

## ライセンス

Copyright 2024 佐藤博亮. All rights reserved.

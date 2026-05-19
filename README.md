# Hono + Drizzle ORM + SQLite API Sample

Hono、Drizzle、SQLiteを利用したシンプルなREST APIのサンプル

## 準備

### 1. リポジトリのクローン

```bash
git clone <repository_url>
cd hono-drizzle-sqlite
```

### 2. 依存関係のインストール

```bash
pnpm install
```

### 3. 環境変数の設定

`.env` ファイルを作成し、以下の内容を設定する

```
DATABASE_URL="file:local.db"
```

### 4. データベースのセットアップ

Drizzle Kitを使用してスキーマをSQLiteにプッシュ

```bash
pnpm db:push
```

### 5. `local.db` にデータ挿入

```bash
npx tsx seed.ts
```

## 開発サーバの起動

```bash
pnpm dev
```

## API エンドポイント

- `GET /users`: 全ユーザを取得
- `GET /users/:id`: 特定のユーザを取得

## 技術スタック

- **Framework:** Hono
- **ORM:** Drizzle
- **Database:** SQLite
- **Runtime:** Node.js

# lateral-thinking-2025-sapporo-intern

# どんなECサイト?
## 同じ商品を"場所"で選ぶ
コーヒー、地酒、米...
生産地によって特徴が変わってくるものもあり、生産地毎の特徴を推し出しているECサイトが多くある。
しかし、地名だけを出されても特徴がどう変わるかのイメージが湧かない...
そこで、商品をマップに出してみました。

いつもお世話になっている製品も、外れて遠くの国の製品も、地図の中でいろいろと見比べてみて
お好みの商品を探してみてください。

---------------

# 使用方法(ユーザー向け)
1. サイトを起動すると以下のような画面が開きます
![How To Use](https://lateral.backlog.com/git/SAPPORO_INTERN_2025_8/sapporo_intern_2025/raw/feature/takubo.y/readme/user_image01.png)

2. マップ上にあるピンをクリック!!
![How To Use](https://lateral.backlog.com/git/SAPPORO_INTERN_2025_8/sapporo_intern_2025/raw/feature/takubo.y/readme/user_image02.png)

3. 商品情報が表示されます
![How To Use](https://lateral.backlog.com/git/SAPPORO_INTERN_2025_8/sapporo_intern_2025/raw/feature/takubo.y/readme/user_image03.png)

4. 買い物を楽しんでください

# 使用方法(開発者向け)
## 開発環境
### フロントエンド
- Next.js           : フロント側の基本的な処理
- Tailwindcss       : スタイル [https://tailwindcss.com/](https://tailwindcss.com/)
- shadcn            : UIライブラリ [https://ui.shadcn.com/](https://ui.shadcn.com/)
- visgl             : Google Maps API表示用 [https://visgl.github.io/react-google-maps/](https://visgl.github.io/react-google-maps/)
- react-hook-form   : フォーム作成用
- zod               : スキーマ

### バックエンド
- Prisma            : データベース操作 [https://www.prisma.io/](https://www.prisma.io/)
- tRPC              : API作成用 [https://trpc.io/](https://trpc.io/)

### その他
- Docker            : 環境構築用
- Node.js           : パッケージ管理

### 導入方法(開発者向け)
1. クローン(お好きなツールでクローンしてください)
2. .envの設定
    `app`直下に`.env`ファイルを製作して以下のコードを打ち込んでください

    [!IMPORTANT]
    `NEXT_PUBLIC_GOOGLE_MAP_API_KEY`には取得したAPIキーを入れてください
    
    [!CAUTION]
    APIキーは絶対にpublicな環境にあげないでください
    
```
DATABASE_URL=postgresql://<ユーザー名>:<パスワード>@localhost:5433/<データベース名>?schema=public
NODE_ENV=development

NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000/api/trpc

NEXT_PUBLIC_GOOGLE_MAP_API_KEY=ここにGoogle maps API Keyを入力
```

3. Dockerで環境構築
    Dockerを使って環境を構築しますプロジェクト上でターミナルを立ち上げて以下のコマンドを実行します
    (実行にはDocker Desktopが導入されていることが前提です)

```
cd docker/

#dockerのイメージ構築
docker compose build

#コンテナの作成
docker compose up -d

```
完了したらコンテナが立ち上がっていることを確認してください

4. Next.jsの起動
    Next.jsを起動してWebアプリを立ち上げます以下のコマンドを実行してください

```
cd app/

#パッケージをインストール(初回のみ)
npm install

#prismaのDB作成(初回のみ)
npx prisma generate

#開発用のマイグレーションを作成・適用(初回・DB更新時のみ)
npx prisma migrate dev

#既定のSeedをDBに登録(初回のみ)

npx prisma db seed

#サーバーの起動
npm run dev

```

正常に起動ができると以下のような画面が出てきます
![Next.js](https://lateral.backlog.com/git/SAPPORO_INTERN_2025_8/sapporo_intern_2025/raw/feature/takubo.y/readme/dev_image01.png)

`- Local:`で指定されたURLにアクセスするとアプリを見ることができます。

### フロントの編集ディレクトリ
`/app/src/~`

画像はこちらから
`/app/public/images/~`

### バックエンドの編集ディレクトリ
Prismaでモデル編集
`/prisma/schema.prisma`

API作成
`app/src/app/api/trpc/[trpc]/~`


----------
2025年度 ラテラルシンキング　札幌インターン 課題で製作

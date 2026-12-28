# Piyoron UI カタログ

Web 版の部品を、動かしながら見られるカタログ。部品ごとに、動く見本、React と HTML/JS の書き方、指定の一覧を並べている。

公開先: https://piyoron-ui.vercel.app

- 部品は npm の版ではなく、同じリポジトリの `web/` をそのまま読む(`vite.config.js` の alias)。`web/` を直すと、カタログもそのまま変わる
- 見本のコードは `piyoron-ui/react` などの、使う側と同じ書き方で import している
- ページは URL の `#/button` のように切り替える(静的な置き場所でもそのまま動く)

## 動かす

```sh
cd catalog
npm install
npm run dev      # 開発用サーバー
npm run build    # dist/ に書き出す
```

## ファイル

| 場所 | 中身 |
|---|---|
| `src/App.jsx` | 上の帯(スタイルと色の切り替え)、左の目次、ページの一覧 |
| `src/pages/` | ページ(はじめに、テーマと色、すりガラス、基本の部品、入力の部品、モーダル、動きのある部品) |
| `src/parts/` | 見本の箱、コードの表示、アイコン |
| `src/catalog.css` | カタログの並べ方 |

## Vercel に置く

| 設定 | 値 |
|---|---|
| Root Directory | `catalog` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

`web/`、`tokens/`、`tools/` も読むので、「Include files outside the root directory in the Build Step」は入れたままにする(既定で入っている)。

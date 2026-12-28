# piyoron-ui

[Piyoron UI](https://github.com/Waka-P/PiyoronUI) の Web 版。Android(Jetpack Compose)版と同じ見た目と動きを、CSS、JS、React で使える。

**[カタログを開く](https://piyoron-ui.vercel.app)**: 部品を動かしながら、書き方と指定の一覧を見られる。

- 見た目のスタイルは「普通(plain)」と「ガラス風(glass)」の2つ
- 色はシード色1色かプリセット(ocean、mint、rose、violet、amber、gold、bubble)から作る
- 押したときの動き、メニュー、ひょうたん型のタブ、ジニー効果を含む

## 見た目

スタイル(左が Plain、右が Glass)

![Plain と Glass の見比べ](https://raw.githubusercontent.com/Waka-P/PiyoronUI/main/docs/images/styles.png)

色(プリセット7種と、シード色から作った例)

![プリセットとシード色の配色](https://raw.githubusercontent.com/Waka-P/PiyoronUI/main/docs/images/colors.png)

ひょうたん型のタブとパネル、メニュー

![ひょうたん型のタブとパネル、メニュー](https://raw.githubusercontent.com/Waka-P/PiyoronUI/main/docs/images/effects.png)

## 入れる

```sh
npm install piyoron-ui
```

React 版を使うときは、`react`、`react-dom`、`@radix-ui/react-tabs`、`@radix-ui/react-toggle-group` も入れる。CSS と JS だけなら要らない。

## 使う(React)

```jsx
import 'piyoron-ui/tokens.css';
import 'piyoron-ui/piyoron.css';
import { PiyoTheme, PiyoButton, PiyoCard } from 'piyoron-ui/react';

<PiyoTheme preset="ocean" style="glass">
  <PiyoCard>お知らせ</PiyoCard>
  <PiyoButton tone="primary">確定</PiyoButton>
</PiyoTheme>
```

## 使う(CSS と JS)

```html
<html data-piyoron-style="plain">   <!-- ガラス風は "glass" -->
<link rel="stylesheet" href="node_modules/piyoron-ui/tokens.css">
<link rel="stylesheet" href="node_modules/piyoron-ui/piyoron.css">

<button class="piyo-btn piyo-primary">確定</button>
```

```js
import { setPiyoPreset, PiyoMenu } from 'piyoron-ui';
```

| 読み込むもの | 中身 |
|---|---|
| `piyoron-ui/tokens.css` | 色、角丸、動きの CSS 変数 |
| `piyoron-ui/piyoron.css` | 部品の CSS(`.piyo-btn`、`.piyo-chip`、`.piyo-tabs`、`.piyo-switch`、`.piyo-field`、`.piyo-modal`、`.piyo-card`、`.piyo-pressable` など) |
| `piyoron-ui` | JS(色の切り替え、モーダル、メニュー、ひょうたん、ジニー、押したときの動き) |
| `piyoron-ui/react` | React 版の部品 |

部品ごとの使い方は [docs/web.md](https://github.com/Waka-P/PiyoronUI/blob/main/docs/web.md)。

## ライセンス

MIT

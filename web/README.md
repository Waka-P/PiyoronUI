# piyoron

[Piyoron UI](https://github.com/Waka-P/PiyoronUI) の Web 版。Android(Jetpack Compose)版と同じ見た目と動きを、CSS、JS、React で使える。

- 見た目のスタイルは「普通(plain)」と「ガラス風(glass)」の2つ
- 色はシード色1色かプリセット(ocean、mint、rose、violet、amber、gold、bubble)から作る
- 押したときの動き、メニュー、ひょうたん型のタブ、ジニー効果を含む

## 入れる

```sh
npm install piyoron
```

React 版を使うときは、`react`、`react-dom`、`@radix-ui/react-tabs`、`@radix-ui/react-toggle-group` も入れる。CSS と JS だけなら要らない。

## 使う(React)

```jsx
import 'piyoron/tokens.css';
import 'piyoron/piyoron.css';
import { PiyoTheme, PiyoButton, PiyoCard } from 'piyoron/react';

<PiyoTheme preset="ocean" style="glass">
  <PiyoCard>お知らせ</PiyoCard>
  <PiyoButton tone="primary">確定</PiyoButton>
</PiyoTheme>
```

## 使う(CSS と JS)

```html
<html data-piyoron-style="plain">   <!-- ガラス風は "glass" -->
<link rel="stylesheet" href="node_modules/piyoron/tokens.css">
<link rel="stylesheet" href="node_modules/piyoron/piyoron.css">

<button class="piyo-btn piyo-primary">確定</button>
```

```js
import { setPiyoPreset, PiyoMenu } from 'piyoron';
```

| 読み込むもの | 中身 |
|---|---|
| `piyoron/tokens.css` | 色、角丸、動きの CSS 変数 |
| `piyoron/piyoron.css` | 部品の CSS(`.piyo-btn`、`.piyo-chip`、`.piyo-tabs`、`.piyo-card`、`.piyo-pressable` など) |
| `piyoron` | JS(色の切り替え、メニュー、ひょうたん、ジニー、押したときの動き) |
| `piyoron/react` | React 版の部品 |

部品ごとの使い方は [docs/web.md](https://github.com/Waka-P/PiyoronUI/blob/main/docs/web.md)。

## ライセンス

MIT

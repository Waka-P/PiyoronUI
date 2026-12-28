# トグルボタン(PiyoSwitch)

オンとオフを切り替えるスイッチ。いくつかの中から選ぶときは選ぶボタン([chip.md](chip.md))を使う。

## 書き方

```kotlin
PiyoSwitch(on, { on = it })
PiyoSwitch(on, { on = it }, enabled = false)
PiyoSwitch(on, onCheckedChange = null)   // 表示だけ。行全体を押せるようにするとき
```

```html
<!-- JS は要らない -->
<label>通知
  <span class="piyo-switch">
    <input type="checkbox" role="switch">
    <span class="piyo-switch-thumb piyo-btn piyo-icon-btn"></span>
  </span>
</label>
```

```jsx
<PiyoSwitch checked={on} onCheckedChange={setOn} aria-label="通知" />
```

## 見た目

| 部分 | Glass | Plain |
|---|---|---|
| 土台(オフ) | 入力欄と同じ(塗り、内側の影の凹み、細い枠) | 入力欄と同じ(塗りと細い枠) |
| 土台(オン) | 主な色を 70% に濃くする(`glass.switch.onTint`)。しゃぼんは塗りボタンと同じ並びの紫から青緑を、明るく鮮やかにしたグラデーション(`presets.bubble.switchFill`) | 主な色を 80% に濃くする(`plain.switch.onTint`)。しゃぼんは塗りボタンの色を使う |
| つまみ | 通常の円のボタンを、枠や影の比率ごと縮めたもの(塗りは透ける)。線状の影のずれだけ 0.6 倍(`glass.switch.ringOffsetX` / `Y`) | 同じ(白い面の上のボタンと同じ色になるよう、下に面の色を敷く) |

乗せたり押したりしても大きさは変わらない。

## 寸法

| 項目 | 値 | トークン |
|---|---|---|
| 土台 | 48 x 28 | `switch.width` / `height` |
| つまみ | 円のボタン(38)の 0.579 倍で約 22、余白 3 | `switch.thumbScale` / `padding` |
| つまみが滑る時間 | 320ms(`easing.standard`。土台の色も一緒に変わる) | `switch.duration` |
| 触れる範囲 | 高さ 48 | `touch.minSize` |

## 決めたこと

| 決めたこと | 理由 |
|---|---|
| 土台は入力欄、つまみは円のボタンと同じにする | 依頼者の希望。凹んだ溝の上を、浮いたボタンが動くように見せる |
| つまみは、ボタンを描いてから縮める | 小さい円に同じ太さの枠と影を描くと、比率が変わって別のものに見えた |
| つまみの塗りを透けたままにする | 依頼者の希望。見やすさより、ボタンと同じ見た目を優先した |
| オンの土台は色を濃くする | つまみの位置だけではオンとオフを見分けにくい |
| 押したときの大きさの動きを付けない | 依頼者の希望。つまみが動くので、押したことはそれで分かる |
| Web は中に `input type="checkbox"` を置く | フォームの送信、キーボード、読み上げをブラウザに任せられる。`input` だけでは枠と影の層が足りず、枠が欠けて見えたので、土台とつまみの要素を分けた |

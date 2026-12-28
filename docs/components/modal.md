# モーダル(PiyoModal、PiyoErrorModal)

後ろの画面を暗くして、確認や入力、エラーを出す面。

## 書き方

```kotlin
if (open) PiyoModal(
    "項目を削除しますか", onDismiss = { open = false },
    message = "削除すると元に戻せない。",
    confirmText = "削除", confirmTone = PiyoTone.Danger, onConfirm = { delete() },
)
if (naming) PiyoModal("名前を変える", { naming = false }, confirmEnabled = name.isNotBlank(), onConfirm = { save() }) {
    PiyoTextField(name, { name = it }, Modifier.fillMaxWidth())
}
if (failed) PiyoErrorModal("保存できませんでした", { failed = false }, message = "通信が切れている。", onRetry = { save() })
```

```js
if (await showPiyoModal({ title: '項目を削除しますか', message: '元に戻せない。', confirmText: '削除', tone: 'danger' })) remove();
if (await showPiyoError({ title: '保存できませんでした', retryText: 'もう一度試す' })) save();
```

```jsx
<PiyoModal open={open} onDismiss={close} title="名前を変える" confirmDisabled={!name} onConfirm={save}>
  <PiyoTextField value={name} onValueChange={setName} />
</PiyoModal>
<PiyoErrorModal open={failed} onDismiss={close} title="保存できませんでした" onRetry={save} />
```

| 指定 | 内容 | 既定 |
|---|---|---|
| `onDismiss` | 取り消すボタン、外を押す、戻る(Esc)で呼ぶ | |
| `confirmText` / `dismissText` | null にするとそのボタンを出さない | `OK` / `キャンセル` |
| `closeText` / `retryText`(エラー) | やり直すボタンは `onRetry` を渡したときだけ(`showPiyoError` は `retryText`) | `閉じる` / `もう一度試す` |
| `dismissible` | false なら、外を押しても戻る(Esc)でも閉じない | true |
| `container`(JS) | 置く要素。テーマを一部の要素だけに付けているときは、その要素を渡す | `document.body` |

- 決めるボタンを押しても自動では閉じない(`onConfirm` の中で閉じる。省くと `onDismiss` を呼ぶ)。`showPiyoModal` と `showPiyoError` はどのボタンでも閉じる
- 長いときは題名とボタンを残し、間だけスクロールする
- 最初のフォーカス(Web): 決めるボタン。取り消せない操作は取り消すボタン。JS と React で中身があるときはブラウザに任せる。変えるときは、置きたい要素に `data-piyo-autofocus`

## 見た目

| 部分 | Glass | Plain |
|---|---|---|
| 面 | カードと同じ斜めの塗り(透かさない)、スイープの枠 .6、外の影(`glass.modal.*`) | `surface` + 細い枠 |
| エラー | 枠を赤のスイープに。上に淡い赤の丸と感嘆符 | 枠を赤に。印は同じ |
| 後ろの画面 | 文字の色を .35 で重ね、2 ぼかす(Android は黒。ぼかしは Android 12 以上で、対応した端末だけ) | 同じ |

## 寸法

| 項目 | 値 | トークン |
|---|---|---|
| 幅 | 最大 400、画面の端から 20 | `modal.maxWidth` / `margin` |
| 余白 | 24、ボタンの上 20 | `modal.padding` / `actionsSpace` |
| 題名 | 17 の太字 | `modal.titleSize` |
| 開閉(Web) | 150ms、8 下から .98 倍で現れる | `modal.duration` / `enterShift` / `enterScale` |

## 決めたこと

| 決めたこと | 理由 |
|---|---|
| 別の窓(Android は `Dialog`、Web は `dialog`) | どこに書いても一番手前に出て、フォーカスの閉じ込めと読み上げを OS やブラウザに任せられる |
| 面を透かさない | 後ろの文字が透けると、大事な確認が読みにくい |
| 中で押し始めて外で離しても閉じない(Web) | 文字を選ぶ操作で閉じてしまうため |

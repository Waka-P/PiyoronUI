# Plain(普通)の分解メモ

既定のスタイル。グラデーション、枠、影を使わず、色の役割(role)で平らに塗るだけ。ガラスなどの飾りは、スタイルを指定したときだけ付く。

## 役割ごとの色

| 面(SurfaceRole) | 塗り | 文字・アイコン |
|---|---|---|
| ボタン(既定) | `fillSelectedBottom` | `contentSelected` |
| ボタン(主な操作) | `primary`(乗せると `primaryStrong`) | `contentOnPrimary` |
| ボタン(取り消せない操作) | `danger`(乗せると `dangerStrong`) | `contentOnPrimary` |
| 選ぶボタン | `background`、選ぶと `fillSelectedBottom` | `contentMuted`、乗せると `primary`、選ぶと `contentSelected` |
| タブの土台、カード、ひょうたん、パネル | `background` | `contentMuted` / `contentDefault` |
| タブのつまみ、ひょうたんの印 | `surface` | `contentSelected` |
| 押せるカード | `background` と、`ringShadow` の細い枠(`plain.edge.width`、1) | `contentDefault` |
| メニュー | `surface` と、`ringShadow` の細い枠(`plain.edge.width`、1) | `contentDefault` |
| メニューの項目 | 乗せたときだけ `fillSelectedBottom` | `contentDefault`、乗せると `primaryStrong`、削除は `danger` |
| 区切り線 | `background` | |
| トグルボタン | 土台は入力欄と同じ、オンは主な色を 50% 混ぜる(`plain.switch.onTint`)。つまみは `surface` の上に、ボタン(既定)と同じ `fillSelectedBottom` | |
| 入力欄 | 主な色を `surface` に 20% 混ぜる(`plain.field.tint`、書いている間は 10%)と細い枠 | `contentDefault` |
| モーダル | `surface` と細い枠(エラーは `danger` の枠) | `contentDefault` |

- 枠はメニュー、モーダル、押せるカード、入力欄、トグルボタンの土台だけ。メニューとモーダルは浮く面なので背景と分けるため、押せるカードは押せないカードと見分けるため
- 文字・アイコンの色の決め方は Glass と同じ(Android は `baseContentColor` を共有)
- 押したときの動き、無効の薄さ、フォーカスの輪郭はスタイルによらず共通(core)

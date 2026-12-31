// 自動生成。手で書き換えない。元は tokens/(npm run tokens で作り直す)
package piyoron.tokens

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

// 全スタイル共通の値(寸法は dp、文字は sp、時間はミリ秒)
object PiyoTokens {
    object Radius {
        val Sm = 8.dp
        val Md = 12.dp
        val Lg = 20.dp
        val Pill = 999.dp
    }

    object Space {
        val Xs = 4.dp
        val Sm = 8.dp
        val Md = 12.dp
        val Lg = 16.dp
        val Xl = 20.dp
        val Xxl = 24.dp
    }

    object Duration {
        val Fast = 150
        val Toggle = 180
        val Segmented = 250
    }

    object Easing {
        val Standard = CubicBezierEasing(0.4f, 0f, 0.2f, 1f)
    }

    object Resize {
        // 中身で大きさが変わるときの時間(カードなど。メニューと同じ)
        val Duration = 220
        // 中身で大きさが変わるときのイージング(初めが速く、なめらかに止まる)
        val Easing = CubicBezierEasing(0.2f, 0.8f, 0.2f, 1f)
    }

    object Font {
        val Family = listOf("Zen Kaku Gothic New", "Hiragino Sans", "Meiryo", "sans-serif")
    }

    object Press {
        // マウスを乗せたときに大きくなる量(幅と高さ。部品の大きさによらず同じ量)
        val HoverGrow = 1.5.dp
        // マウスで押したときに、乗せたときの大きさから縮む量
        val ActiveShrink = 1.1.dp
        // 指で押したときに、元の大きさから縮む量
        val TouchShrink = 1.5.dp
        val HoverDuration = 180
        val ActiveDuration = 70
        // 長押ししたまま動かして選ぶとき、動かせるようになるまでの長さ
        val LongPressDelay = 400
    }

    object Touch {
        val MinSize = 48.dp
    }

    object Text {
        val Size = 14.sp
        val SizeSmall = 13.sp
        val Weight = FontWeight(500)
    }

    object Control {
        val Height = 38.dp
        val PaddingX = 16.dp
        val Gap = 6.dp
        val IconSize = 20.dp
        val DisabledOpacity = 0.45f
        val FocusWidth = 2.dp
        val FocusOffset = 2.dp
    }

    object Chip {
        val PaddingX = 14.dp
        val PaddingY = 6.dp
        val Gap = 8.dp
    }

    object Card {
        // カードの左右の余白(参照実装の 1.5rem)
        val PaddingX = 24.dp
        // カードの上下の余白(参照実装の 1.3rem)
        val PaddingY = 20.8.dp
        // カードの丸み度合い(横幅が基準の長さのときの、横幅に対する角の半径の割合。カタログのジニーの「お知らせ」240x150 の角丸 20 が基準)
        val Roundness = 0.0833f
        // 丸み度合いを測る基準の横幅(「お知らせ」の 240)
        val RoundnessBase = 240.dp
        // 横幅が広くなったときの、角の半径の増え方(1 で比例、0 で固定)
        val RoundnessGrowth = 0.3f
    }

    object Menu {
        val MinWidth = 140.dp
        val Padding = 5.dp
        val Radius = 14.dp
        // メニューを開いているボタンが大きくなる量(メニューの側へ。反対側の端はそろえたまま)
        val OpenGrow = 4.dp
        // メニューをボタンに重ねる幅
        val Overlap = 10.dp
        // メニューの後ろの画面をぼかす強さ(Android 12 以上)
        val BackdropBlur = 8.dp
        // 重なった所をくり抜くときの、ボタンのまわりの余白
        val NotchGap = 4.dp
        // 画面の端から空ける幅
        val Margin = 8.dp
        val ItemPaddingX = 12.dp
        val ItemPaddingY = 8.dp
        val ItemRadius = 9.dp
        // 項目の中のアイコン、文字、補足の間
        val ItemGap = 8.dp
        // 文字と右寄せの補足の間
        val DetailGap = 12.dp
        val IconSize = 18.dp
        val TextSize = 13.5.sp
        val DetailSize = 11.5.sp
        // 区切り線の上下の空き(参照実装の margin-top 9px と線の位置 -5px)
        val DividerSpace = 4.5.dp
        val DividerInset = 8.dp
        // 開き始めと閉じ終わりの大きさ
        val OpenScale = 0.3f
        val OpenDuration = 200
        val FadeDuration = 160
        val SlideDuration = 220
        // 中身で大きさが変わるときの時間(イージングは easing)
        val ResizeDuration = 220
        // 項目の背景と文字の色が変わる時間
        val ItemDuration = 120
        val Easing = CubicBezierEasing(0.2f, 0.8f, 0.2f, 1f)
        // CSS の ease-out
        val FadeEasing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    }

    object Switch {
        val Width = 48.dp
        val Height = 28.dp
        // つまみの大きさ(円のボタンに対する倍率。38 → 22)
        val ThumbScale = 0.57895f
        // つまみのまわりの余白
        val Padding = 3.dp
        // つまみが滑り、土台の色が変わる時間
        val Duration = 320
    }

    object Modal {
        val MaxWidth = 400.dp
        // 画面の端から空ける幅
        val Margin = 20.dp
        val Padding = 24.dp
        // 題名、文、中身の間
        val Gap = 8.dp
        // 自由に置く中身どうしの間
        val ContentGap = 12.dp
        // 下のボタンの上の空き
        val ActionsSpace = 20.dp
        val TitleSize = 17.sp
        // 文の行の高さ(文字の大きさに対する倍率)
        val LineHeight = 1.7f
        // エラーの印の丸の大きさ
        val IconBox = 44.dp
        val IconSize = 24.dp
        // エラーの印の丸の濃さ
        val IconTint = 0.12f
        // 後ろの画面を暗くする濃さ
        val ScrimOpacity = 0.35f
        // 後ろの画面をぼかす強さ(対応した端末だけ)
        val ScrimBlur = 2.dp
        val Duration = 150
        // 開き始めに下へずらす量(Web)
        val EnterShift = 8.dp
        // 開き始めの大きさ(Web)
        val EnterScale = 0.98f
    }

    object Tabs {
        val TrackPadding = 3.dp
        val TrackBorder = 1.dp
        val ItemPaddingX = 4.dp
        val ItemPaddingY = 7.dp
    }

    object Genie {
        val Duration = 340
        val Easing = CubicBezierEasing(0.45f, 0f, 0.8f, 0.4f)
        val Neck = 16.dp
    }

    object Gourd {
        val ButtonSize = 48.dp
        val Gap = 12.dp
        val Padding = 6.dp
        val IconSize = 22.dp
        val Fillet = 12.dp
        // ひょうたんの左端からパネルの左端まで(ボタンの大きさ / 1.1 + 余白)
        val PanelLeft = 49.6.dp
        val SwitchDuration = 380
        // 印の前の端と後ろの端の動き(初動はゆっくり)
        val SwitchEasing = CubicBezierEasing(0.7f, 0f, 0.4f, 1f)
        // 印の後ろの端が前の端より遅れて動き出す時点(移動の時間に対する割合)
        val Trail = 0.2f
        // 弾みありの印の移動の時間
        val BounceDuration = 560
        // 伸びた印の最も細い幅(ボタンの大きさに対する割合)
        val Waist = 0.7f
        // 弾みを付けたとき、伸びる前に印が縮んで後ろへためる量
        val Anticipation = 4.dp
        // 弾みを付けたとき、印の先が行き先を通り過ぎる量
        val Overshoot = 5.dp
        // 印をくびれに合わせるときの、ひょうたんの縁からの余白
        val FitInset = 4.dp
        // 移った先のアイコンの色が変わる時点(移動の時間に対する割合)
        val ArriveAt = 0.55f
    }
}

// Glass スタイルの、色によらない値
object GlassTokens {
    object Edge {
        val Width = 1.dp
    }

    object Fill {
        // 塗りの濃さに掛ける割合(1 が元の濃さ、0 で塗らない)
        val Opacity = 1f
    }

    object Ring {
        val Width = 1.dp
        val Blur = 1.dp
        val OffsetX = 1.dp
        val OffsetY = 2.dp
    }

    object Backdrop {
        val Blur = 12.dp
        val Saturate = 1.4f
    }

    object Frost {
        val EdgeOpacity = 0.6f
    }

    object Tone {
        // プリセットが toneFill を持つときの、主な操作のグラデーションの向き(CSS の角度)
        val FillAngle = 120f
        // toneFill のグラデーションを押したときに重ねる黒の濃さ
        val HoverDarken = 0.1f
    }

    object Chip {
        val TintRest = 0.03f
        val TintHover = 0.08f
        val EdgeRest = 0.26f
        val EdgeHover = 0.6f
        val EdgeSideRatio = 0.65f
        val EdgeAngle = 100f
        val Border = 1.dp
        val RingWidth = 0.8.dp
        val RingBlur = 0.8.dp
        val RingOffsetX = 0.5.dp
        val RingOffsetY = 0.8.dp
    }

    object Field {
        val Tint = 0.1f
        val TintFocus = 0.05f
        val EdgeFocusWidth = 1.dp
    }

    object Switch {
        // オンの土台に主な色を混ぜる割合(オフは field.tint)
        val OnTint = 0.7f
        // つまみの線状の影のずれ(縮める前の値。ボタンの 0.6 倍)
        val RingOffsetX = 0.6.dp
        val RingOffsetY = 1.2.dp
    }

    object Modal {
        val EdgeOpacity = 0.6f
    }

    object Tabs {
        // 枠を通常ボタン(0)と選んだチップ(1)のどちらに寄せるか
        val ThumbEdgeBlend = 0.5f
        val TrackEdgeOpacity = 0.3f
        val RingBlur = 0.7.dp
        val RingOffsetX = 1.dp
        val RingOffsetY = 1.5.dp
    }

    object Card {
        val EdgeOpacity = 0.5f
        val StaticEdgeOpacity = 0.3f
        val StaticRingOpacity = 0.25f
        val RingWidth = 0.5.dp
        val RingBlur = 1.dp
        val RingOffsetX = 1.5.dp
        val RingOffsetY = 1.5.dp
        val BackdropBlur = 14.dp
        val BackdropSaturate = 1.5f
    }
}

// Plain スタイルの値
object PlainTokens {
    object Edge {
        // メニューの面の枠の太さ(浮く面だけ、背景と分けるために付ける)
        val Width = 1.dp
    }

    object Field {
        // 入力欄に主な色を混ぜる割合
        val Tint = 0.2f
        val TintFocus = 0.1f
    }

    object Switch {
        // オンのスイッチの土台に主な色を混ぜる割合
        val OnTint = 0.8f
    }

    object Tone {
        // プリセットが toneFill を持つとき、主な操作にマウスを乗せたら真ん中の色に混ぜる黒の割合
        val HoverDarken = 0.1f
    }
}

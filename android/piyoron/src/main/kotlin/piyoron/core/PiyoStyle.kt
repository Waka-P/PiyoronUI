package piyoron.core

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.Stable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import piyoron.style.glass.GlassStyle
import piyoron.style.plain.PlainStyle
import piyoron.tokens.GlassTokens
import piyoron.tokens.PiyoTokens

// 面の種類。スタイルはこれを見て描き分ける
enum class SurfaceRole { Button, Chip, TabTrack, FrostedTrack, TabThumb, Card, ClickableCard, Field, SwitchTrack, SwitchThumb, Modal, Menu, MenuItem, Divider }

// 色の調子
enum class PiyoTone { Default, Primary, Danger }

// 部品の状態
@Immutable
data class PiyoState(
    val hovered: Boolean = false,
    val pressed: Boolean = false,
    val focused: Boolean = false,
    val selected: Boolean = false,
    val enabled: Boolean = true,
)

// 見た目のスタイル。部品は面の描画と文字色をここに頼む
@Stable
interface PiyoStyle {

    // すりガラスの面(FrostedTrack)を持つか。持たないスタイルは後ろをぼかさない
    val frosted: Boolean get() = false

    // 面(塗り、枠、影)を描く。fill を渡すと、塗りの色だけを部品側の色にする
    @Composable
    fun Modifier.surface(shape: Shape, role: SurfaceRole, state: PiyoState, tone: PiyoTone, fill: Color? = null): Modifier

    // 面の上の文字・アイコンの色
    @Composable
    fun contentColor(role: SurfaceRole, state: PiyoState, tone: PiyoTone): Color

    companion object {
        // 飾りのない平らな面(既定)
        val Plain: PiyoStyle = PlainStyle

        // ガラス風の面
        val Glass: PiyoStyle = GlassStyle
    }
}

// 後ろをぼかす面。土台は backdrop の引数で、メニューは自分でぼかす。つまみはぼかした土台の上、モーダルは透けない
private val FrostedRoles = setOf(SurfaceRole.Button, SurfaceRole.Chip, SurfaceRole.Card, SurfaceRole.ClickableCard, SurfaceRole.Field, SurfaceRole.SwitchTrack)

// 現在のスタイルで面を描く(Glass では、後ろの中身があればぼかして敷く)
@Composable
fun Modifier.piyoSurface(
    shape: Shape,
    role: SurfaceRole,
    state: PiyoState = PiyoState(),
    tone: PiyoTone = PiyoTone.Default,
    fill: Color? = null,
): Modifier {
    val backdrop = LocalPiyoBackdrop.current
    // 今の見た目を変えないよう、鮮やかさはそのままにする
    val base = if (backdrop != null && role in FrostedRoles && canFrost()) piyoBackdropBlur(backdrop, shape, Piyo.backdropBlur, 1f) else this
    return with(Piyo.style) { base.surface(shape, role, state, tone, fill) }
}

// すりガラスの土台を敷く。backdrop がない、スタイルか端末が対応していないときは、ふつうの土台にする
@Composable
internal fun Modifier.piyoTrackSurface(shape: Shape, backdrop: PiyoBackdrop?): Modifier =
    if (backdrop != null && canFrost()) {
        piyoBackdropBlur(backdrop, shape, Piyo.backdropBlur, GlassTokens.Backdrop.Saturate)
            .piyoSurface(shape, SurfaceRole.FrostedTrack)
    } else {
        piyoSurface(shape, SurfaceRole.TabTrack)
    }

// 今のスタイルと端末で、すりガラスにできるか
@Composable
internal fun canFrost(): Boolean = Piyo.style.frosted && canBlurBackdrop

// 面の上の文字・アイコンの色(スタイルに共通の決め方)
@Composable
internal fun baseContentColor(role: SurfaceRole, state: PiyoState, tone: PiyoTone): Color {
    val roles = Piyo.colors
    val target = when (role) {
        SurfaceRole.Button -> if (tone == PiyoTone.Default) roles.contentSelected else roles.contentOnPrimary
        SurfaceRole.Field, SurfaceRole.Modal, SurfaceRole.SwitchTrack, SurfaceRole.SwitchThumb -> roles.contentDefault
        SurfaceRole.Chip -> when {
            state.selected -> roles.contentSelected
            state.hovered -> roles.primary
            else -> roles.contentMuted
        }
        SurfaceRole.TabTrack, SurfaceRole.FrostedTrack, SurfaceRole.TabThumb -> if (state.selected) roles.contentSelected else roles.contentMuted
        SurfaceRole.Card, SurfaceRole.ClickableCard -> if (tone == PiyoTone.Default) roles.contentDefault else roles.contentOnPrimary
        SurfaceRole.Menu, SurfaceRole.Divider -> roles.contentDefault
        SurfaceRole.MenuItem -> when {
            tone == PiyoTone.Danger -> roles.danger
            state.hovered || state.focused || state.pressed -> roles.primaryStrong
            else -> roles.contentDefault
        }
    }
    return animatedContentColor(role, target)
}

// 文字・アイコンの色を、面の役割ごとの速さで変える
@Composable
internal fun animatedContentColor(role: SurfaceRole, target: Color): Color {
    val duration = when {
        Piyo.reduceMotion -> 0
        role == SurfaceRole.MenuItem -> PiyoTokens.Menu.ItemDuration
        role == SurfaceRole.TabTrack || role == SurfaceRole.FrostedTrack || role == SurfaceRole.TabThumb -> PiyoTokens.Duration.Segmented
        else -> PiyoTokens.Duration.Toggle
    }
    return animateColorAsState(target, tween(duration), label = "content").value
}

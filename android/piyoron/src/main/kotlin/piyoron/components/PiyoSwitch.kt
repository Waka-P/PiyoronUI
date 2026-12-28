package piyoron.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.wrapContentSize
import androidx.compose.foundation.selection.toggleable
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.LayoutDirection
import piyoron.core.Piyo
import piyoron.core.PiyoTone
import piyoron.core.SurfaceRole
import piyoron.core.disabledAlpha
import piyoron.core.focusRing
import piyoron.core.piyoSurface
import piyoron.core.rememberPiyoState
import piyoron.core.touchTarget
import piyoron.effects.genie.reportGenieAnchor
import piyoron.tokens.PiyoTokens

// オンとオフを切り替えるスイッチ(トグルボタン)。つまみが左右に滑る(小さいので、乗せたり押したりしても大きさは変えない)
// onCheckedChange を null にすると表示だけになる(行全体を押せるようにして、行のほうで切り替えるとき)
@Composable
fun PiyoSwitch(
    checked: Boolean,
    onCheckedChange: ((Boolean) -> Unit)?,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    interactionSource: MutableInteractionSource? = null,
) {
    val source = interactionSource ?: remember { MutableInteractionSource() }
    val state = rememberPiyoState(source, selected = checked, enabled = enabled)
    val shape = Piyo.shapes.pill
    val duration = if (Piyo.reduceMotion) 0 else PiyoTokens.Switch.Duration
    val position by animateFloatAsState(if (checked) 1f else 0f, tween(duration, easing = PiyoTokens.Easing.Standard), label = "thumb")
    val direction = if (LocalLayoutDirection.current == LayoutDirection.Rtl) -1 else 1
    val toggle = if (onCheckedChange != null) Modifier.toggleable(checked, source, null, enabled, Role.Switch, onCheckedChange).touchTarget() else Modifier
    Box(
        modifier
            .then(toggle)
            .reportGenieAnchor(shape)
            .disabledAlpha(enabled)
            .focusRing(state.focused, shape)
            // 動くたびにまわりまで描き直さないよう、層を分ける
            .graphicsLayer()
            .piyoSurface(shape, SurfaceRole.SwitchTrack, state, PiyoTone.Primary)
            .size(PiyoTokens.Switch.Width, PiyoTokens.Switch.Height)
            .padding(PiyoTokens.Switch.Padding),
    ) {
        // つまみは通常の円のボタンをその大きさのまま描き、枠や影の比率ごと縮める
        Box(
            Modifier
                .graphicsLayer {
                    val scale = PiyoTokens.Switch.ThumbScale
                    val travel = PiyoTokens.Switch.Width - PiyoTokens.Switch.Padding * 2 - PiyoTokens.Control.Height * scale
                    transformOrigin = TransformOrigin(if (direction > 0) 0f else 1f, 0f)
                    scaleX = scale
                    scaleY = scale
                    translationX = travel.toPx() * position * direction
                }
                .wrapContentSize(Alignment.TopStart, unbounded = true)
                .size(PiyoTokens.Control.Height)
                .piyoSurface(Piyo.shapes.circle, SurfaceRole.SwitchThumb, state),
        )
    }
}

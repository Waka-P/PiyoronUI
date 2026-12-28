package piyoron.components

import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.style.TextAlign
import piyoron.core.LocalPiyoContentColor
import piyoron.core.LocalPiyoTextStyle
import piyoron.core.Piyo
import piyoron.core.LocalPiyoBackdrop
import piyoron.core.PiyoBackdrop
import piyoron.core.PiyoState
import piyoron.core.PiyoText
import piyoron.core.dragSelect
import piyoron.core.dragSelectItem
import piyoron.core.rememberDragSelectState
import piyoron.core.PiyoTone
import piyoron.core.SurfaceRole
import piyoron.core.canFrost
import piyoron.core.disabledAlpha
import piyoron.core.focusRing
import piyoron.core.piyoSurface
import piyoron.core.piyoTrackSurface
import piyoron.core.rememberIndicatorMotion
import piyoron.core.rememberPiyoState
import piyoron.effects.genie.reportGenieAnchor
import piyoron.tokens.PiyoTokens

// タブの既定値
object PiyoTabsDefaults {

    // 選んだ項目のつまみ(現在のスタイルの面)
    @Composable
    fun Indicator() {
        Box(Modifier.fillMaxSize().piyoSurface(Piyo.shapes.pill, SurfaceRole.TabThumb, PiyoState(selected = true)))
    }
}

// 切り替えのタブ。選んだ項目へつまみが滑る
// backdrop(後ろの中身。PiyoBackdropBox の中では自動)があると、土台がすりガラスになる(Glass、Android 12 以上)
@Composable
fun PiyoTabs(
    tabs: List<String>,
    selectedIndex: Int,
    onSelect: (Int) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    backdrop: PiyoBackdrop? = LocalPiyoBackdrop.current,
    indicator: @Composable () -> Unit = { PiyoTabsDefaults.Indicator() },
) {
    val count = tabs.size.coerceAtLeast(1)
    // 長押ししたまま動かしている間は、指の下の項目に印を動かす(離した所で選ぶ)
    val drag = rememberDragSelectState()
    val shown = drag.preview as? Int ?: selectedIndex
    val motion = rememberIndicatorMotion(shown, PiyoTokens.Duration.Segmented, PiyoTokens.Easing.Standard)
    val role = if (backdrop != null && canFrost()) SurfaceRole.FrostedTrack else SurfaceRole.TabTrack
    val inset = PiyoTokens.Tabs.TrackPadding + PiyoTokens.Tabs.TrackBorder
    Box(
        modifier = modifier
            .reportGenieAnchor(Piyo.shapes.pill)
            .piyoTrackSurface(Piyo.shapes.pill, backdrop)
            .disabledAlpha(enabled)
            .padding(inset)
            .selectableGroup()
            .dragSelect(drag, enabled),
    ) {
        Box(Modifier.matchParentSize()) {
            Box(
                Modifier
                    .fillMaxHeight()
                    .fillMaxWidth(1f / count)
                    .graphicsLayer { translationX = motion.position * size.width },
            ) { indicator() }
        }
        Row {
            tabs.forEachIndexed { i, label ->
                TabItem(label, role, i == selectedIndex, i == shown, enabled, { onSelect(i) }, Modifier.weight(1f).dragSelectItem(drag, i, enabled) { onSelect(i) })
            }
        }
    }
}

// タブの1項目。shown は印が乗っているか(長押しで動かしている間は、選んだ項目と違うことがある)
@Composable
private fun TabItem(label: String, role: SurfaceRole, selected: Boolean, shown: Boolean, enabled: Boolean, onClick: () -> Unit, modifier: Modifier) {
    val source = remember { MutableInteractionSource() }
    val state = rememberPiyoState(source, selected = shown, enabled = enabled)
    val color = Piyo.style.contentColor(role, state, PiyoTone.Default)
    val minHeight = PiyoTokens.Touch.MinSize - (PiyoTokens.Tabs.TrackPadding + PiyoTokens.Tabs.TrackBorder) * 2
    Box(
        modifier = modifier
            .heightIn(min = minHeight)
            .focusRing(state.focused, Piyo.shapes.pill)
            .selectable(selected, source, null, enabled, Role.Tab, onClick)
            .padding(horizontal = PiyoTokens.Tabs.ItemPaddingX, vertical = PiyoTokens.Tabs.ItemPaddingY),
        contentAlignment = Alignment.Center,
    ) {
        CompositionLocalProvider(LocalPiyoContentColor provides color) {
            PiyoText(label, style = LocalPiyoTextStyle.current.copy(textAlign = TextAlign.Center), maxLines = 1)
        }
    }
}

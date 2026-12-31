package piyoron.style.glass

import androidx.compose.ui.unit.dp
import androidx.compose.ui.geometry.Offset
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.innerShadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.drawOutline
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.DpOffset
import piyoron.core.Piyo
import piyoron.core.PiyoGradient
import piyoron.core.PiyoShadow
import piyoron.core.PiyoState
import piyoron.core.PiyoStyle
import piyoron.core.PiyoTone
import piyoron.core.SurfaceRole
import piyoron.core.animatedContentColor
import piyoron.core.baseContentColor
import piyoron.core.blendStops
import piyoron.core.PiyoChangingShape
import piyoron.core.blurredRing
import piyoron.core.innerShadowApprox
import piyoron.core.strokeConicInside
import piyoron.core.mixSrgb
import piyoron.core.outerShadow
import piyoron.core.strokeInside
import piyoron.core.toBrush
import piyoron.core.toShadow
import piyoron.tokens.GlassColors
import piyoron.tokens.GlassTokens
import piyoron.tokens.PiyoColorRoles
import piyoron.tokens.PiyoTokens
import piyoron.tokens.glassColors

// 塗りの濃さ(fillOpacity)を変えない面。つまみは土台の上で輪郭を保ち、モーダルは後ろを透かさない
private val SolidRoles = setOf(SurfaceRole.TabThumb, SurfaceRole.SwitchThumb, SurfaceRole.Modal, SurfaceRole.MenuItem, SurfaceRole.Divider)

// ガラス風のスタイル(塗り + スイープグラデーションの枠 + 線状の影)
internal object GlassStyle : PiyoStyle {

    override val frosted: Boolean = true

    // role ごとにガラスの面を組み立てる
    @Composable
    override fun Modifier.surface(shape: Shape, role: SurfaceRole, state: PiyoState, tone: PiyoTone, fill: Color?): Modifier {
        val roles = Piyo.colors
        val glass = remember(roles) { glassColors(roles) }
        val look = when (role) {
            SurfaceRole.Button -> buttonLook(roles, glass, state, tone)
            SurfaceRole.Field -> fieldLook(roles, glass, state)
            SurfaceRole.Chip -> chipLook(roles, glass, state)
            SurfaceRole.TabTrack -> trackLook(roles, glass)
            SurfaceRole.FrostedTrack -> frostedTrackLook(roles, glass)
            SurfaceRole.TabThumb -> thumbLook(roles, glass)
            SurfaceRole.SwitchThumb -> switchThumbLook(roles, glass)
            SurfaceRole.Card -> cardLook(roles, glass, clickable = false, tone = tone)
            SurfaceRole.ClickableCard -> cardLook(roles, glass, clickable = true, tone = tone)
            SurfaceRole.SwitchTrack -> switchTrackLook(roles, glass, state)
            SurfaceRole.Modal -> modalLook(roles, glass, tone)
            SurfaceRole.Menu -> menuLook(glass)
            SurfaceRole.MenuItem -> menuItemLook(glass, state, tone)
            SurfaceRole.Divider -> GlassLook(fill = solidFill(glass.menuDivider), shadows = emptyList(), ring = null, edge = null)
        }
        val painted = if (fill == null) look else GlassLook(solidFill(fill), look.shadows, look.ring, look.edge, look.ringOnTop)
        // 部品が色を渡したときと、透かさない面は、濃さを変えない
        val opacity = if (fill != null || role in SolidRoles) 1f else Piyo.fillOpacity.coerceIn(0f, 1f)
        return glassLayers(shape, painted, opacity)
    }

    // 面の上の文字・アイコンの色
    @Composable
    override fun contentColor(role: SurfaceRole, state: PiyoState, tone: PiyoTone): Color {
        if (role != SurfaceRole.FrostedTrack) return baseContentColor(role, state, tone)
        val roles = Piyo.colors
        val glass = remember(roles) { glassColors(roles) }
        return animatedContentColor(role, if (state.selected) glass.frostContentSelected else glass.frostContentMuted)
    }
}

// 線状の影
private class Ring(val color: Color, val width: Dp, val blur: Dp, val offset: DpOffset)

// 面の描き方一式
private class GlassLook(
    val fill: DrawScope.(Shape, Float) -> Unit,
    val shadows: List<PiyoShadow>,
    val ring: Ring?,
    val edge: (DrawScope.(Shape) -> Unit)?,
    val ringOnTop: Boolean = false,
)

// 外の影、塗り、内側の影、線状の影、枠の順に重ねる(外の影は内側に透けないよう自前で描く)
private fun Modifier.glassLayers(shape: Shape, look: GlassLook, opacity: Float): Modifier {
    var m = this
    m = m.drawBehind {
        look.shadows.filter { !it.inset }.forEach { outerShadow(shape, it) }
        look.fill(this, shape, opacity)
    }
    val insets = look.shadows.filter { it.inset }
    val changing = shape is PiyoChangingShape
    if (!changing) insets.forEach { m = m.innerShadow(shape, it.toShadow()) }
    return m.drawBehind {
        if (changing) insets.forEach { innerShadowApprox(shape, it) }
        if (!look.ringOnTop) look.ring?.let { blurredRing(shape, it.width, it.blur, it.offset, it.color) }
        look.edge?.invoke(this, shape)
        if (look.ringOnTop) look.ring?.let { blurredRing(shape, it.width, it.blur, it.offset, it.color) }
    }
}

// 形をブラシで塗る
private fun DrawScope.fillShape(shape: Shape, brush: Brush, alpha: Float = 1f) {
    drawOutline(shape.createOutline(size, layoutDirection, this), brush, alpha)
}

// 上から下へのグラデーションで塗る
private fun verticalFill(top: Color, bottom: Color): DrawScope.(Shape, Float) -> Unit =
    { shape, alpha -> fillShape(shape, Brush.verticalGradient(listOf(top, bottom)), alpha) }

// 角度つきのグラデーションで塗る
private fun gradientFill(gradient: PiyoGradient): DrawScope.(Shape, Float) -> Unit =
    { shape, alpha -> fillShape(shape, gradient.toBrush(size), alpha) }

// CSS の conic-gradient と同じ並びの枠
private fun sweepEdge(stops: List<Pair<Float, Color>>, alpha: Float = 1f): DrawScope.(Shape) -> Unit =
    { shape -> strokeConicInside(shape, GlassTokens.Edge.Width.toPx(), stops, alpha) }

// 角度つきのグラデーションの枠
private fun linearEdge(gradient: PiyoGradient): DrawScope.(Shape) -> Unit =
    { shape -> strokeInside(shape, GlassTokens.Edge.Width.toPx(), gradient.toBrush(size)) }

// 標準の線状の影
private fun defaultRing(roles: PiyoColorRoles) = Ring(
    roles.ringShadow,
    GlassTokens.Ring.Width,
    GlassTokens.Ring.Blur,
    DpOffset(GlassTokens.Ring.OffsetX, GlassTokens.Ring.OffsetY),
)

// ボタン(tone で塗りと枠を染める)
private fun buttonLook(roles: PiyoColorRoles, glass: GlassColors, state: PiyoState, tone: PiyoTone): GlassLook {
    val hover = state.hovered
    val shadows = if (hover) glass.shadowHover else glass.shadowIdle
    val ring = defaultRing(roles)
    return when (tone) {
        PiyoTone.Default -> GlassLook(
            fill = if (hover) verticalFill(glass.fillHoverTop, glass.fillHoverBottom) else verticalFill(roles.fillTop, roles.fillBottom),
            shadows = shadows,
            ring = ring,
            edge = sweepEdge(roles.edgeStops),
        )
        PiyoTone.Primary -> GlassLook(
            fill = roles.toneFill?.takeIf { it.size >= 2 }?.let { toneGradientFill(it, roles.toneFillAt, hover) } ?: solidFill(if (hover) glass.tonePrimaryFillHover else glass.tonePrimaryFill),
            shadows = shadows,
            ring = ring,
            edge = sweepEdge(glass.toneEdgePrimary),
        )
        PiyoTone.Danger -> GlassLook(
            fill = solidFill(if (hover) glass.toneDangerFillHover else glass.toneDangerFill),
            shadows = shadows,
            ring = ring,
            edge = sweepEdge(glass.toneEdgeDanger),
        )
    }
}

// 入力欄(濃いめの塗り、内側の影の凹み、フォーカス中はボタンと同じ枠)
@Composable
private fun fieldLook(roles: PiyoColorRoles, glass: GlassColors, state: PiyoState): GlassLook {
    return sunkenLook(roles, glass, if (state.focused) GlassTokens.Field.TintFocus else GlassTokens.Field.Tint, state.focused, PiyoTokens.Duration.Toggle)
}

// 凹んだ面(入力欄とスイッチの土台)。target は主な色を混ぜる割合、swept は枠をボタンと同じスイープにするか
@Composable
private fun sunkenLook(roles: PiyoColorRoles, glass: GlassColors, target: Float, swept: Boolean, duration: Int): GlassLook {
    val spec = tween<Float>(if (Piyo.reduceMotion) 0 else duration, easing = PiyoTokens.Easing.Standard)
    // 動いている間に組み立て直さないよう、描くときに読む
    val tint by animateFloatAsState(target, spec, label = "sunkenTint")
    val edgeWidth = GlassTokens.Edge.Width
    val rainbow = roles.toneEdge?.map { it.second }?.takeIf { it.size >= 2 }
    val fill: DrawScope.(Shape, Float) -> Unit = if (rainbow == null) {
        { shape, alpha -> fillShape(shape, SolidColor(mixSrgb(roles.primary, roles.surface, tint)), alpha) }
    } else {
        { shape, alpha ->
            fillShape(shape, SolidColor(mixSrgb(roles.primary, roles.surface, tint * 0.5f)), alpha)
            fillShape(shape, evenGradient(GlassTokens.Tone.FillAngle, rainbow.map { it.copy(alpha = tint * 1.2f) }).toBrush(size), alpha)
        }
    }
    return GlassLook(
        fill = fill,
        shadows = glass.fieldShadow,
        ring = null,
        edge = if (swept) {
            { shape -> strokeConicInside(shape, GlassTokens.Field.EdgeFocusWidth.toPx(), roles.edgeStops, 1f) }
        } else {
            { shape -> strokeInside(shape, edgeWidth.toPx(), SolidColor(glass.fieldEdge)) }
        },
    )
}

// 主な操作をグラデーションで塗る(Web と同じ向き。押したときは少し暗く)
private fun toneGradientFill(colors: List<Color>, at: List<Float>?, hover: Boolean): DrawScope.(Shape, Float) -> Unit = { shape, alpha ->
    fillShape(shape, toneGradient(if (hover) colors.map { mixSrgb(Color.Black, it, GlassTokens.Tone.HoverDarken) } else colors, at).toBrush(size), alpha)
}

// 主な操作の色の並びを、斜めのグラデーションにする(at は色の位置。なければ等間隔)
private fun toneGradient(colors: List<Color>, at: List<Float>?): PiyoGradient =
    if (at != null && at.size == colors.size) PiyoGradient(GlassTokens.Tone.FillAngle, at.zip(colors)) else evenGradient(GlassTokens.Tone.FillAngle, colors)

// 色を等しい間隔で並べた、角度つきのグラデーション
private fun evenGradient(angle: Float, colors: List<Color>): PiyoGradient =
    PiyoGradient(angle, colors.mapIndexed { i, c -> i / (colors.size - 1).toFloat() to c })

// 1色で塗る
private fun solidFill(color: Color): DrawScope.(Shape, Float) -> Unit = { shape, alpha -> fillShape(shape, SolidColor(color), alpha) }

// 選ぶボタン(未選択は淡く、選ぶと塗りが濃くなり線状の影が出る)
@Composable
private fun chipLook(roles: PiyoColorRoles, glass: GlassColors, state: PiyoState): GlassLook {
    val spec = tween<Float>(if (Piyo.reduceMotion) 0 else PiyoTokens.Duration.Toggle)
    val tintTarget = when {
        state.selected -> roles.fillSelectedBottom.alpha
        state.hovered -> GlassTokens.Chip.TintHover
        else -> GlassTokens.Chip.TintRest
    }
    val edgeTarget = if (state.hovered && !state.selected) GlassTokens.Chip.EdgeHover else GlassTokens.Chip.EdgeRest
    val tint by animateFloatAsState(tintTarget, spec, label = "tint")
    val edgeMix by animateFloatAsState(edgeTarget, spec, label = "edge")
    val primary = roles.primary
    val fill: DrawScope.(Shape, Float) -> Unit = { shape, alpha ->
        fillShape(shape, SolidColor(primary.copy(alpha = tint)), alpha)
        fillShape(shape, Brush.verticalGradient(listOf(glass.chipGlossTop, glass.chipGlossBottom)), alpha)
    }
    if (state.selected) {
        return GlassLook(
            fill = fill,
            shadows = glass.shadowIdle,
            ring = Ring(
                roles.ringShadow,
                GlassTokens.Chip.RingWidth,
                GlassTokens.Chip.RingBlur,
                DpOffset(GlassTokens.Chip.RingOffsetX, GlassTokens.Chip.RingOffsetY),
            ),
            edge = sweepEdge(glass.toneEdgePrimary),
        )
    }
    val side = mixSrgb(primary, roles.surface, edgeMix * GlassTokens.Chip.EdgeSideRatio)
    val middle = mixSrgb(primary, roles.surface, edgeMix)
    val edge = PiyoGradient(GlassTokens.Chip.EdgeAngle, listOf(0f to side, 0.5f to middle, 1f to side))
    return GlassLook(
        fill = fill,
        shadows = if (state.hovered) glass.chipShadowHover else glass.chipShadowRest,
        ring = null,
        edge = linearEdge(edge),
    )
}

// タブの土台(極薄。枠はボタンと同じ並びを薄く)
private fun trackLook(roles: PiyoColorRoles, glass: GlassColors) = GlassLook(
    fill = gradientFill(glass.tabsTrackFill),
    shadows = emptyList(),
    ring = null,
    edge = sweepEdge(roles.edgeStops, GlassTokens.Tabs.TrackEdgeOpacity),
)

// すりガラスの土台(後ろのぼかしの上に、半透明の白を重ねる)
private fun frostedTrackLook(roles: PiyoColorRoles, glass: GlassColors) = GlassLook(
    fill = gradientFill(glass.frostFill),
    shadows = emptyList(),
    ring = null,
    edge = sweepEdge(roles.edgeStops, GlassTokens.Frost.EdgeOpacity),
)

// タブのつまみ(立体的な内側影 + 線状の影。塗りと枠は通常ボタンと選んだチップの中間)
private fun thumbLook(roles: PiyoColorRoles, glass: GlassColors) = GlassLook(
    fill = gradientFill(glass.tabsThumbFill),
    shadows = glass.tabsThumbShadow,
    ring = Ring(
        glass.tabsRingColor,
        GlassTokens.Ring.Width,
        GlassTokens.Tabs.RingBlur,
        DpOffset(GlassTokens.Tabs.RingOffsetX, GlassTokens.Tabs.RingOffsetY),
    ),
    edge = sweepEdge(blendStops(roles.edgeStops, glass.toneEdgePrimary, GlassTokens.Tabs.ThumbEdgeBlend)),
    ringOnTop = true,
)

// スイッチの土台(入力欄と同じ。オンのときは主な色を濃くするか、塗りボタンの色の並びを重ねる)
@Composable
private fun switchTrackLook(roles: PiyoColorRoles, glass: GlassColors, state: PiyoState): GlassLook {
    val tone = (roles.switchFill ?: roles.toneFill)?.takeIf { it.size >= 2 }
    val tint = if (state.selected && tone == null) GlassTokens.Switch.OnTint else GlassTokens.Field.Tint
    val track = sunkenLook(roles, glass, tint, swept = false, PiyoTokens.Switch.Duration)
    if (tone == null) return track
    val spec = tween<Float>(if (Piyo.reduceMotion) 0 else PiyoTokens.Switch.Duration, easing = PiyoTokens.Easing.Standard)
    val on by animateFloatAsState(if (state.selected) 1f else 0f, spec, label = "switchOn")
    val fill: DrawScope.(Shape, Float) -> Unit = { shape, alpha ->
        track.fill(this, shape, alpha)
        if (on > 0f) fillShape(shape, toneGradient(tone, roles.toneFillAt).toBrush(size), alpha * on)
    }
    return GlassLook(fill, track.shadows, track.ring, track.edge)
}

// スイッチのつまみ(通常のボタンと同じ。線状の影のずれだけ小さくする)
private fun switchThumbLook(roles: PiyoColorRoles, glass: GlassColors): GlassLook {
    val button = buttonLook(roles, glass, PiyoState(), PiyoTone.Default)
    val offset = DpOffset(GlassTokens.Switch.RingOffsetX, GlassTokens.Switch.RingOffsetY)
    return GlassLook(button.fill, button.shadows, Ring(roles.ringShadow, GlassTokens.Ring.Width, GlassTokens.Ring.Blur, offset), button.edge)
}

// モーダルの面(透けない塗り、ボタンと同じ枠、2段の外の影)。Danger は枠を赤くする
private fun modalLook(roles: PiyoColorRoles, glass: GlassColors, tone: PiyoTone) = GlassLook(
    fill = gradientFill(glass.modalFill),
    shadows = glass.modalShadow,
    ring = null,
    edge = sweepEdge(if (tone == PiyoTone.Danger) glass.toneEdgeDanger else roles.edgeStops, GlassTokens.Modal.EdgeOpacity),
)

// メニューの面(半透明の面、主な色の薄い1本の枠、2段の外の影)
private fun menuLook(glass: GlassColors) = GlassLook(
    fill = solidFill(glass.menuFill),
    shadows = glass.menuShadow,
    ring = null,
    edge = { shape -> strokeInside(shape, GlassTokens.Edge.Width.toPx(), SolidColor(glass.menuEdge)) },
)

// メニューの項目(マウスを乗せる、フォーカス、押したときだけ淡い背景)
@Composable
private fun menuItemLook(glass: GlassColors, state: PiyoState, tone: PiyoTone): GlassLook {
    val active = state.enabled && (state.hovered || state.focused || state.pressed)
    val hover = if (tone == PiyoTone.Danger) glass.menuItemDangerHover else glass.menuItemHover
    val spec = tween<Color>(if (Piyo.reduceMotion) 0 else PiyoTokens.Menu.ItemDuration)
    val color by animateColorAsState(if (active) hover else hover.copy(alpha = 0f), spec, label = "item")
    return GlassLook(fill = { shape, alpha -> fillShape(shape, SolidColor(color), alpha) }, shadows = emptyList(), ring = null, edge = null)
}

// カード(斜めのグラデーション、薄い枠)。押せないカードは枠と線状の影をさらに薄くし、押せるカードと見分けやすくする
private fun cardLook(roles: PiyoColorRoles, glass: GlassColors, clickable: Boolean, tone: PiyoTone = PiyoTone.Default): GlassLook {
    val ring = Ring(
        if (clickable) roles.ringShadow else roles.ringShadow.copy(alpha = roles.ringShadow.alpha * GlassTokens.Card.StaticRingOpacity),
        GlassTokens.Card.RingWidth,
        GlassTokens.Card.RingBlur,
        DpOffset(GlassTokens.Card.RingOffsetX, GlassTokens.Card.RingOffsetY),
    )
    return when (tone) {
        PiyoTone.Default -> GlassLook(
            fill = gradientFill(glass.cardFill),
            shadows = emptyList(),
            ring = ring,
            edge = sweepEdge(roles.edgeStops, if (clickable) GlassTokens.Card.EdgeOpacity else GlassTokens.Card.StaticEdgeOpacity),
        )
        PiyoTone.Primary -> GlassLook(
            fill = roles.toneFill?.takeIf { it.size >= 2 }?.let { toneGradientFill(it, roles.toneFillAt, hover = false) }
                ?: gradientFill(glass.cardPrimaryFill),
            shadows = emptyList(),
            ring = ring,
            edge = sweepEdge(glass.toneEdgePrimary),
        )
        PiyoTone.Danger -> GlassLook(
            fill = solidFill(glass.toneDangerFill),
            shadows = emptyList(),
            ring = ring,
            edge = sweepEdge(glass.toneEdgeDanger),
        )
    }
}

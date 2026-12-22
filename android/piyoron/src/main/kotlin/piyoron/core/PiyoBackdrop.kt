package piyoron.core

import android.graphics.ColorMatrixColorFilter
import android.graphics.RenderEffect as NativeRenderEffect
import android.graphics.Shader
import android.os.Build
import androidx.annotation.RequiresApi
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.ColorMatrix
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.RenderEffect
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.addOutline
import androidx.compose.ui.graphics.asComposeRenderEffect
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.rememberGraphicsLayer
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntSize
import kotlin.math.roundToInt

// すりガラスの後ろに見せる中身。後ろの要素に piyoBackdropSource を付け、上に重ねる部品に渡す
@Stable
class PiyoBackdrop internal constructor(internal val layer: GraphicsLayer) {
    internal var origin by mutableStateOf(Offset.Zero)
}

// すりガラスの後ろの中身を覚える
@Composable
fun rememberPiyoBackdrop(): PiyoBackdrop {
    val layer = rememberGraphicsLayer()
    return remember(layer) { PiyoBackdrop(layer) }
}

// すりガラスの後ろになる要素に付ける(背景の色もこの中で塗る。すりガラスの部品は、この要素の外に重ねる)
fun Modifier.piyoBackdropSource(backdrop: PiyoBackdrop): Modifier =
    onGloballyPositioned { backdrop.origin = it.positionInRoot() }
        .graphicsLayer()
        .drawWithContent {
            backdrop.layer.record { this@drawWithContent.drawContent() }
            drawLayer(backdrop.layer)
        }

// 後ろをぼかせる端末か(Android 12 以上)
internal val canBlurBackdrop: Boolean get() = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S

// 後ろの中身をぼかして敷く
@Composable
internal fun Modifier.piyoBackdropBlur(backdrop: PiyoBackdrop, shape: Shape, blur: Dp, saturate: Float): Modifier {
    val layer = rememberGraphicsLayer()
    val position = remember { mutableStateOf(Offset.Zero) }
    return onGloballyPositioned { position.value = it.positionInRoot() }
        .drawBehind { drawBackdropBlur(backdrop.layer, position.value - backdrop.origin, shape, layer, blur.toPx(), saturate) }
}

// 後ろの層から自分の下にあたる所だけを切り出してぼかし、形で切り抜いて描く(origin は後ろの層から見た位置)
internal fun DrawScope.drawBackdropBlur(back: GraphicsLayer, origin: Offset, shape: Shape, layer: GraphicsLayer, radius: Float, saturate: Float = 1f) {
    if (radius <= 0f || Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return
    val pad = radius * 2
    layer.renderEffect = backdropEffect(radius, saturate)
    layer.record(size = IntSize((size.width + pad * 2).roundToInt(), (size.height + pad * 2).roundToInt())) {
        translate(pad - origin.x, pad - origin.y) { drawLayer(back) }
    }
    val path = Path().apply { addOutline(shape.createOutline(size, layoutDirection, this@drawBackdropBlur)) }
    clipPath(path) { translate(-pad, -pad) { drawLayer(layer) } }
}

// ぼかしてから、色の鮮やかさを変える効果
@RequiresApi(Build.VERSION_CODES.S)
private fun backdropEffect(radius: Float, saturate: Float): RenderEffect {
    val blur = NativeRenderEffect.createBlurEffect(radius, radius, Shader.TileMode.CLAMP)
    if (saturate == 1f) return blur.asComposeRenderEffect()
    val matrix = ColorMatrix().apply { setToSaturation(saturate) }
    return NativeRenderEffect.createColorFilterEffect(ColorMatrixColorFilter(matrix.values), blur).asComposeRenderEffect()
}

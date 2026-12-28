package piyoron.components

import android.os.Build
import android.view.WindowManager
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.addPathNodes
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.paneTitle
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.compose.ui.window.DialogWindowProvider
import piyoron.core.LocalPiyoBackdrop
import piyoron.core.LocalPiyoContentColor
import piyoron.core.LocalPiyoOverlay
import piyoron.core.LocalPiyoTextStyle
import piyoron.core.Piyo
import piyoron.core.PiyoIcon
import piyoron.core.PiyoOverlayHost
import piyoron.core.PiyoState
import piyoron.core.PiyoText
import piyoron.core.PiyoTone
import piyoron.core.SurfaceRole
import piyoron.core.piyoSurface
import piyoron.tokens.PiyoTokens

// 通常のモーダル(題名、文、自由な中身、取り消すボタンと決めるボタン)。表示する間だけ置く
// confirmText か dismissText を null にすると、そのボタンを出さない。取り消せない操作は confirmTone を Danger にする
// dismissible が false なら、外を押しても戻る操作でも閉じない
@Composable
fun PiyoModal(
    title: String,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    message: String? = null,
    confirmText: String? = "OK",
    onConfirm: () -> Unit = onDismiss,
    confirmTone: PiyoTone = PiyoTone.Primary,
    confirmEnabled: Boolean = true,
    dismissText: String? = "キャンセル",
    dismissible: Boolean = true,
    content: (@Composable ColumnScope.() -> Unit)? = null,
) {
    ModalFrame(title, message, PiyoTone.Default, dismissible, onDismiss, modifier, content) {
        if (dismissText != null) PiyoButton(dismissText, onDismiss)
        if (confirmText != null) PiyoButton(confirmText, onConfirm, tone = confirmTone, enabled = confirmEnabled)
    }
}

// エラーのモーダル(赤い印と枠)。onRetry を渡すと、やり直すボタンも出す
@Composable
fun PiyoErrorModal(
    title: String,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    message: String? = null,
    closeText: String = "閉じる",
    retryText: String = "もう一度試す",
    onRetry: (() -> Unit)? = null,
    dismissible: Boolean = true,
    content: (@Composable ColumnScope.() -> Unit)? = null,
) {
    ModalFrame(title, message, PiyoTone.Danger, dismissible, onDismiss, modifier, content) {
        PiyoButton(closeText, onDismiss)
        if (onRetry != null) PiyoButton(retryText, onRetry, tone = PiyoTone.Primary)
    }
}

// モーダルの共通部分(別の窓、面、題名、文、スクロールする中身、下のボタン)
@Composable
private fun ModalFrame(
    title: String,
    message: String?,
    tone: PiyoTone,
    dismissible: Boolean,
    onDismiss: () -> Unit,
    modifier: Modifier,
    content: (@Composable ColumnScope.() -> Unit)?,
    actions: @Composable () -> Unit,
) {
    val properties = DialogProperties(dismissOnBackPress = dismissible, dismissOnClickOutside = dismissible, usePlatformDefaultWidth = false)
    Dialog(onDismissRequest = { if (dismissible) onDismiss() }, properties = properties) {
        ModalWindow()
        // 影を描くまわりの余白も窓の中なので、押したら外と同じく閉じる
        Box(
            Modifier
                .pointerInput(dismissible, onDismiss) { detectTapGestures { if (dismissible) onDismiss() } }
                .padding(PiyoTokens.Modal.Margin),
            contentAlignment = Alignment.Center,
        ) {
            Box(
                modifier
                    .widthIn(max = PiyoTokens.Modal.MaxWidth)
                    .fillMaxWidth()
                    // 中の余白を押しても閉じない
                    .pointerInput(Unit) { detectTapGestures {} }
                    .semantics { paneTitle = title }
                    .piyoSurface(Piyo.shapes.large, SurfaceRole.Modal, PiyoState(), tone),
            ) {
                // 中のメニューが、後ろの画面ではなくこの窓に出るようにする
                CompositionLocalProvider(
                    LocalPiyoOverlay provides null,
                    LocalPiyoBackdrop provides null,
                    LocalPiyoContentColor provides Piyo.style.contentColor(SurfaceRole.Modal, PiyoState(), tone),
                ) {
                    PiyoOverlayHost { ModalBody(title, message, tone, content, actions) }
                }
            }
        }
    }
}

// モーダルの中身。長いときは題名とボタンを残して、間だけスクロールする
@Composable
private fun ModalBody(title: String, message: String?, tone: PiyoTone, content: (@Composable ColumnScope.() -> Unit)?, actions: @Composable () -> Unit) {
    val text = LocalPiyoTextStyle.current
    Column(Modifier.fillMaxWidth().padding(PiyoTokens.Modal.Padding)) {
        if (tone == PiyoTone.Danger) ErrorMark(Modifier.align(Alignment.CenterHorizontally).padding(bottom = PiyoTokens.Modal.ContentGap))
        PiyoText(
            title,
            Modifier.semantics { heading() }.then(if (tone == PiyoTone.Danger) Modifier.align(Alignment.CenterHorizontally) else Modifier),
            style = text.copy(fontSize = PiyoTokens.Modal.TitleSize, fontWeight = FontWeight.Bold),
        )
        if (message != null || content != null) {
            Column(
                Modifier.weight(1f, fill = false).fillMaxWidth().padding(top = PiyoTokens.Modal.Gap).verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(PiyoTokens.Modal.ContentGap),
            ) {
                if (message != null) {
                    PiyoText(message, color = Piyo.colors.contentMuted, style = text.copy(lineHeight = PiyoTokens.Text.Size * PiyoTokens.Modal.LineHeight))
                }
                content?.invoke(this)
            }
        }
        FlowRow(
            Modifier.fillMaxWidth().padding(top = PiyoTokens.Modal.ActionsSpace),
            horizontalArrangement = Arrangement.spacedBy(PiyoTokens.Modal.Gap, Alignment.End),
        ) { actions() }
    }
}

// エラーの印(淡い赤の丸に、感嘆符)
@Composable
private fun ErrorMark(modifier: Modifier) {
    val danger = Piyo.colors.danger
    Box(modifier.size(PiyoTokens.Modal.IconBox).background(danger.copy(alpha = PiyoTokens.Modal.IconTint), Piyo.shapes.circle), contentAlignment = Alignment.Center) {
        PiyoIcon(ErrorIcon, "エラー", tint = danger, size = PiyoTokens.Modal.IconSize)
    }
}

// 感嘆符の線のアイコン
private val ErrorIcon: ImageVector = ImageVector.Builder("error", 24.dp, 24.dp, 24f, 24f).addPath(
    pathData = addPathNodes("M12 5v9M12 18.5v.01"),
    stroke = SolidColor(Color.Black),
    strokeLineWidth = 2.6f,
    strokeLineCap = StrokeCap.Round,
).build()

// 窓の設定(後ろの画面を暗くし、対応した端末ではぼかす。動きを減らす設定では、開閉の動きを止める)
@Composable
private fun ModalWindow() {
    val window = (LocalView.current.parent as? DialogWindowProvider)?.window ?: return
    val reduce = Piyo.reduceMotion
    val blur = with(LocalDensity.current) { PiyoTokens.Modal.ScrimBlur.roundToPx() }
    SideEffect {
        window.setDimAmount(PiyoTokens.Modal.ScrimOpacity)
        if (reduce) window.setWindowAnimations(0)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            window.addFlags(WindowManager.LayoutParams.FLAG_BLUR_BEHIND)
            window.attributes = window.attributes.apply { blurBehindRadius = blur }
        }
    }
}

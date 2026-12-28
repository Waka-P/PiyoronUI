// モーダル(通常とエラー)。開閉は JS 版をそのまま使う

import { useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ERROR_ICON, PiyoModal as ModalCore } from '../modal.js';
import { PiyoButton, ThemeContext, cx } from './basic.jsx';

// モーダルの共通部分(dialog、題名、文、スクロールする中身、下のボタン)
// 中のメニューは、後ろの画面ではなくこのモーダルに出す
function ModalFrame({ open, onDismiss, title, message, danger = false, dismissible = true, className, style, actions, children }) {
  const theme = useContext(ThemeContext);
  const id = useId();
  const ref = useRef(null);
  const core = useRef(null);
  const [dialog, setDialog] = useState(null);
  // 閉じる動きが終わるまで残す
  const [mounted, setMounted] = useState(open);
  const dismiss = useRef(onDismiss);
  dismiss.current = onDismiss;
  if (open && !mounted) setMounted(true);
  useLayoutEffect(() => {
    if (!mounted) return undefined;
    core.current = new ModalCore(ref.current, { onDismiss: () => dismiss.current?.() });
    setDialog(ref.current);
    return () => core.current.destroy();
  }, [mounted, theme]);
  useEffect(() => {
    if (!mounted) return;
    if (open) core.current.open();
    else core.current.close(() => setMounted(false));
  }, [open, mounted, theme]);
  useEffect(() => {
    if (core.current) core.current.dismissible = dismissible;
  }, [dismissible, mounted, theme]);
  if (!mounted) return null;
  return createPortal(
    <dialog
      ref={ref}
      role={danger ? 'alertdialog' : undefined}
      aria-labelledby={`${id}-title`}
      aria-describedby={message ? `${id}-message` : undefined}
      className={cx('piyo-modal', danger && 'piyo-danger', className)}
      style={style}
    >
      <ThemeContext.Provider value={dialog}>
        {danger && (
          <span className="piyo-modal-icon" role="img" aria-label="エラー">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ERROR_ICON} /></svg>
          </span>
        )}
        <h2 id={`${id}-title`} className="piyo-modal-title">{title}</h2>
        {(message || children) && (
          <div className="piyo-modal-body">
            {message && <p id={`${id}-message`} className="piyo-modal-message">{message}</p>}
            {children}
          </div>
        )}
        <div className="piyo-modal-actions">{actions}</div>
      </ThemeContext.Provider>
    </dialog>,
    theme ?? document.body,
  );
}

// 最初のフォーカスを置く印
function autofocus(on) {
  return on ? { 'data-piyo-autofocus': '' } : {};
}

// 通常のモーダル。onDismiss は閉じようとしたとき(取り消すボタン、Esc、外を押す)に呼ぶ。open は使う側で変える
// confirmTone を danger(取り消せない操作)にすると、最初のフォーカスを取り消すほうに置く
// confirmText か dismissText を null にすると、そのボタンを出さない。dismissible が false なら Esc でも外を押しても閉じない
export function PiyoModal({ onDismiss, onConfirm = onDismiss, confirmText = 'OK', confirmTone = 'primary', confirmDisabled = false, dismissText = 'キャンセル', children, ...props }) {
  const safe = confirmTone === 'danger' && dismissText !== null;
  const actions = (
    <>
      {dismissText !== null && <PiyoButton onClick={onDismiss} {...autofocus(safe || (confirmText === null && !children))}>{dismissText}</PiyoButton>}
      {confirmText !== null && <PiyoButton tone={confirmTone} disabled={confirmDisabled} onClick={onConfirm} {...autofocus(!safe && !children)}>{confirmText}</PiyoButton>}
    </>
  );
  return <ModalFrame onDismiss={onDismiss} actions={actions} {...props}>{children}</ModalFrame>;
}

// エラーのモーダル(赤い印と枠)。onRetry を渡すと、やり直すボタンも出す
export function PiyoErrorModal({ onDismiss, onRetry, closeText = '閉じる', retryText = 'もう一度試す', children, ...props }) {
  const actions = (
    <>
      <PiyoButton onClick={onDismiss} {...autofocus(!onRetry)}>{closeText}</PiyoButton>
      {onRetry && <PiyoButton tone="primary" onClick={onRetry} {...autofocus(true)}>{retryText}</PiyoButton>}
    </>
  );
  return <ModalFrame danger onDismiss={onDismiss} actions={actions} {...props}>{children}</ModalFrame>;
}

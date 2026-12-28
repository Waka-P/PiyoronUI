// 長押しを受ける(カードなど、押せる要素に付ける)。長押しのあとに来るクリックは捨てる

import { cssNumber } from './motion.js';

// 長押しになる前に、これ以上動いたらやめる(px)
const SLOP = 8;

// element の長押しで onLongPress を呼ぶ。キーボードではメニューキーか Shift+F10。止めるときは返した関数を呼ぶ
export function piyoLongPress(element, onLongPress) {
  const abort = new AbortController();
  const { signal } = abort;
  let timer = 0;
  let start = null;
  let fired = false;

  // 待つのをやめる
  const cancel = () => {
    clearTimeout(timer);
    start = null;
  };

  element.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    fired = false;
    start = { x: e.clientX, y: e.clientY };
    clearTimeout(timer);
    timer = setTimeout(() => {
      fired = true;
      navigator.vibrate?.(10);
      onLongPress();
    }, cssNumber('--piyo-press-long-press-delay', element) || 400);
  }, { signal });
  element.addEventListener('pointermove', (e) => {
    if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > SLOP) cancel();
  }, { signal });
  for (const name of ['pointerup', 'pointercancel', 'pointerleave']) element.addEventListener(name, cancel, { signal });
  // 長押しのメニューは、押している間だけ止める(右クリックはそのまま)
  element.addEventListener('contextmenu', (e) => {
    if (start) e.preventDefault();
  }, { signal });
  element.addEventListener('click', (e) => {
    if (!fired || e.detail === 0) return;
    fired = false;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, { signal, capture: true });
  element.addEventListener('keydown', (e) => {
    if (e.key !== 'ContextMenu' && !(e.shiftKey && e.key === 'F10')) return;
    e.preventDefault();
    onLongPress();
  }, { signal });
  // 止める
  return () => {
    cancel();
    abort.abort();
  };
}

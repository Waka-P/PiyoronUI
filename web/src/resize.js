// 中身で高さが変わるとき、なめらかに変える(Android の piyoAnimateSize と同じ時間とイージング)
// CSS だけでは中身に合わせた高さの変化を動かせないので、変わる前後の高さを測って動かす

import { cssNumber, cssValue, reduceMotion } from './motion.js';

// element の高さの変化を動かす。止めるときは返した関数を呼ぶ
// 横幅が変わったとき(画面の大きさの変化など)は動かさない
export function piyoAnimateSize(element) {
  if (typeof ResizeObserver === 'undefined') return () => {};
  let height = element.offsetHeight;
  let width = element.offsetWidth;
  let running = null;

  // 中身が変わったとき、今見えている高さから新しい高さへ動かす
  const update = () => {
    const from = running ? element.offsetHeight : height;
    running?.cancel();
    running = null;
    const to = element.offsetHeight;
    const resized = element.offsetWidth !== width;
    height = to;
    width = element.offsetWidth;
    if (resized || !from || !to || Math.abs(to - from) < 1 || reduceMotion(element)) return;
    const style = getComputedStyle(element);
    // height に含まれない分(余白と枠)
    const extra = style.boxSizing === 'border-box' ? 0
      : ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'].reduce((sum, k) => sum + parseFloat(style[k]), 0);
    // 縁の影は残し、はみ出した中身だけを切る
    const clip = 'inset(-4px)';
    const animation = element.animate([
      { height: `${from - extra}px`, minHeight: 0, clipPath: clip },
      { height: `${to - extra}px`, minHeight: 0, clipPath: clip },
    ], { duration: cssNumber('--piyo-resize-duration', element) || 220, easing: cssValue('--piyo-resize-easing', element) || 'ease-out' });
    running = animation;
    animation.onfinish = () => {
      if (running === animation) running = null;
    };
  };

  const resize = new ResizeObserver(update);
  const text = new MutationObserver(update);
  // 今の子を見張る(要素は大きさ、文字は中身)
  const watch = () => {
    resize.disconnect();
    text.disconnect();
    for (const node of element.childNodes) {
      if (node.nodeType === Node.ELEMENT_NODE) resize.observe(node);
      else if (node.nodeType === Node.TEXT_NODE) text.observe(node, { characterData: true });
    }
  };
  const children = new MutationObserver(() => {
    watch();
    update();
  });
  watch();
  children.observe(element, { childList: true });
  // 止める
  return () => {
    resize.disconnect();
    text.disconnect();
    children.disconnect();
    running?.cancel();
  };
}

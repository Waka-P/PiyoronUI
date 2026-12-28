// モーダル(通常とエラー)。土台は dialog 要素で、フォーカスの閉じ込めと Esc はブラウザに任せる

import { reduceMotion } from './motion.js';

// エラーの印(感嘆符)の線
export const ERROR_ICON = 'M12 5v9M12 18.5v.01';

// 押した位置が要素の外(暗くした後ろの画面)か
function outside(element, event) {
  const r = element.getBoundingClientRect();
  return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
}

// 開閉。element は dialog.piyo-modal。閉じようとしたとき(Esc、外を押す)に onDismiss を呼ぶ
// onDismiss を省くと、そのまま閉じる。dismissible が false なら Esc でも外を押しても閉じない
export class PiyoModal {
  // 閉じる操作をつなぐ
  constructor(element, { onDismiss, dismissible = true } = {}) {
    this.element = element;
    this.dismissible = dismissible;
    this.onDismiss = onDismiss ?? (() => this.close());
    this.abort = new AbortController();
    const { signal } = this.abort;
    element.addEventListener('cancel', (e) => {
      if (e.target !== element) return;
      e.preventDefault();
      if (this.dismissible) this.onDismiss();
    }, { signal });
    // Esc を続けて押すと、ブラウザは cancel を止めても閉じるので、キーのほうで受ける
    element.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      e.preventDefault();
      // 中でメニューが開いていれば、メニューだけが閉じる(menu.js が受ける)
      if (this.dismissible && !element.querySelector('.piyo-menu:not([hidden])')) this.onDismiss();
    }, { signal });
    // 中で押し始めて外で離したとき(文字を選ぶときなど)は閉じない
    let pressedOutside = false;
    element.addEventListener('pointerdown', (e) => {
      pressedOutside = e.target === element && outside(element, e);
    }, { signal });
    element.addEventListener('click', (e) => {
      if (!pressedOutside || e.target !== element || !outside(element, e)) return;
      pressedOutside = false;
      if (this.dismissible) this.onDismiss();
    }, { signal });
  }

  // 開いているか(閉じる途中は含まない)
  get isOpen() {
    return this.element.open && !this.element.hasAttribute('data-piyo-closing');
  }

  // 開く。フォーカスは data-piyo-autofocus の要素に置く(なければブラウザに任せる)
  open() {
    clearTimeout(this.timer);
    this.element.removeAttribute('data-piyo-closing');
    if (!this.element.open) this.element.showModal();
    this.element.querySelector('[data-piyo-autofocus]')?.focus();
  }

  // 閉じる(動きが終わってから消す)。消えたら onClosed を呼ぶ
  close(onClosed) {
    if (!this.element.open) {
      onClosed?.();
      return;
    }
    clearTimeout(this.timer);
    // 消す
    const finish = () => {
      this.element.removeAttribute('data-piyo-closing');
      this.element.close();
      onClosed?.();
    };
    if (reduceMotion(this.element)) {
      finish();
      return;
    }
    // 開くときの動きと同じ名前なので、いったん止めてから逆向きに動かす
    this.element.style.animation = 'none';
    void this.element.offsetWidth;
    this.element.style.animation = '';
    this.element.setAttribute('data-piyo-closing', '');
    this.timer = setTimeout(finish, parseFloat(getComputedStyle(this.element).getPropertyValue('--piyo-modal-duration')) || 150);
  }

  // 後片付け
  destroy() {
    clearTimeout(this.timer);
    this.abort.abort();
    this.element.removeAttribute('data-piyo-closing');
    if (this.element.open) this.element.close();
  }
}

// 要素を作る
function el(tag, className, ...children) {
  const node = document.createElement(tag);
  node.className = className;
  node.append(...children.filter((c) => c !== null && c !== undefined));
  return node;
}

// エラーの印
function errorMark() {
  const mark = el('span', 'piyo-modal-icon');
  mark.setAttribute('role', 'img');
  mark.setAttribute('aria-label', 'エラー');
  mark.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ERROR_ICON}"/></svg>`;
  return mark;
}

// 題名と文に付ける番号
let count = 0;

// モーダルを作って開き、押したボタンで決まる結果(決めるほうなら true)を返す
function show({ title, message, content, buttons, danger, dismissible, container }) {
  return new Promise((resolve) => {
    const id = `piyo-modal-${count += 1}`;
    const heading = el('h2', 'piyo-modal-title', title);
    heading.id = `${id}-title`;
    const text = message ? el('p', 'piyo-modal-message', message) : null;
    const actions = el('div', 'piyo-modal-actions');
    const body = text || content ? el('div', 'piyo-modal-body', text, content) : null;
    const dialog = el('dialog', `piyo-modal${danger ? ' piyo-danger' : ''}`, danger ? errorMark() : null, heading, body, actions);
    if (danger) dialog.setAttribute('role', 'alertdialog');
    dialog.setAttribute('aria-labelledby', heading.id);
    if (text) {
      text.id = `${id}-message`;
      dialog.setAttribute('aria-describedby', text.id);
    }
    let done = false;
    // 閉じて結果を返す(2度押されても1度だけ)
    const finish = (result) => {
      if (done) return;
      done = true;
      modal.close(() => {
        modal.destroy();
        dialog.remove();
      });
      resolve(result);
    };
    for (const { text: label, tone, result, focus } of buttons) {
      const button = el('button', `piyo-btn${tone && tone !== 'default' ? ` piyo-${tone}` : ''}`, label);
      button.type = 'button';
      if (focus) button.setAttribute('data-piyo-autofocus', '');
      button.addEventListener('click', () => finish(result));
      actions.append(button);
    }
    const modal = new PiyoModal(dialog, { dismissible, onDismiss: () => finish(false) });
    container.append(dialog);
    modal.open();
  });
}

// 通常のモーダルを出す。決めたら true、取り消したら false になる Promise を返す
// tone が danger(取り消せない操作)なら、赤いボタンにして、最初のフォーカスを取り消すほうに置く。dismissText を null にするとボタンは1つ
export function showPiyoModal({ title, message, content, confirmText = 'OK', dismissText = 'キャンセル', tone = 'primary', dismissible = true, container = document.body }) {
  const safe = tone === 'danger' && dismissText !== null;
  const buttons = [
    ...(dismissText !== null ? [{ text: dismissText, result: false, focus: safe }] : []),
    { text: confirmText, tone, result: true, focus: !safe && !content },
  ];
  return show({ title, message, content, buttons, dismissible, container });
}

// エラーのモーダルを出す。retryText を渡すとやり直すボタンも出し、押したら true になる
export function showPiyoError({ title, message, content, closeText = '閉じる', retryText, dismissible = true, container = document.body }) {
  const buttons = [
    { text: closeText, result: false, focus: !retryText },
    ...(retryText ? [{ text: retryText, tone: 'primary', result: true, focus: true }] : []),
  ];
  return show({ title, message, content, buttons, danger: true, dismissible, container });
}

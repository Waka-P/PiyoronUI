// 基本の部品(テーマ、ボタン、選ぶボタン、タブ、カード、スイッチ、入力欄)。見た目は piyoron.css のクラスに任せる

import { createContext, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import * as ToggleGroup from '@radix-ui/react-toggle-group';
import { setPiyoPreset, setPiyoSeed } from '../theme.js';
import { piyoPressStyle } from '../press.js';
import { piyoGlassStyle } from '../glass.js';
import '../card.js';
import { dragSelect } from '../drag-select.js';
import { piyoAnimateSize } from '../resize.js';
import { piyoLongPress } from '../long-press.js';

// クラス名をつなぐ(空は飛ばす)
export function cx(...names) {
  return names.filter(Boolean).join(' ');
}

// 制御されていてもいなくても使える値(value があればそれを、なければ内部の値を使う)
export function useControllable(value, defaultValue, onChange) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  // 値を変える
  const set = (next) => {
    if (!controlled) setInner(next);
    onChange?.(next);
  };
  return [controlled ? value : inner, set];
}

// テーマの要素(メニューなど、外に出す部品の置き場所)
export const ThemeContext = createContext(null);

// テーマ(中の部品にスタイルと色を渡す)。style の既定は plain(ガラスは 'glass')。preset はプリセットの名前、seed はシード色、reduceMotion で動きを減らす
// fillOpacity はすりガラスの塗りの濃さ(0〜1。1 が元の濃さ)、backdropBlur は後ろのぼかしの強さ(px。0 でぼかさない)
export function PiyoTheme({ style = 'plain', preset, seed, reduceMotion, pressMotion, fillOpacity, backdropBlur, className, children, ...props }) {
  const [element, setElement] = useState(null);
  useLayoutEffect(() => {
    if (element && seed) setPiyoSeed(seed, { element });
    else if (element) setPiyoPreset(preset ?? 'ocean', { element });
  }, [element, seed, preset]);
  const vars = { ...(pressMotion && piyoPressStyle(pressMotion)), ...piyoGlassStyle({ fillOpacity, backdropBlur }) };
  return (
    <div ref={setElement} data-piyoron-style={style} data-piyoron-reduce-motion={reduceMotion ? 'true' : undefined} className={className} style={vars} {...props}>
      <ThemeContext.Provider value={element}>{children}</ThemeContext.Provider>
    </div>
  );
}

// ボタン。tone は default、primary、danger。文字がなくアイコンだけなら円になる(aria-label を付ける)
// 円のときは size と iconSize(px)で大きさを変えられる
export function PiyoButton({ tone = 'default', icon, size, iconSize, className, style, children, type = 'button', ...props }) {
  const iconOnly = icon && (children === undefined || children === null);
  const sized = { ...(size && { '--piyo-btn-size': `${size}px` }), ...(iconSize && { '--piyo-btn-icon-size': `${iconSize}px` }), ...style };
  return (
    <button type={type} className={cx('piyo-btn', iconOnly && 'piyo-icon-btn', tone !== 'default' && `piyo-${tone}`, className)} style={sized} {...props}>
      {icon}
      {children}
    </button>
  );
}

// 1つで使う選ぶボタン(押すたびに選ぶ・外す)
export function PiyoChip({ selected, defaultSelected = false, onSelectedChange, className, children, onClick, ...props }) {
  const [on, setOn] = useControllable(selected, defaultSelected, onSelectedChange);
  return (
    <button
      type="button"
      aria-pressed={on}
      className={cx('piyo-chip', className)}
      onClick={(e) => {
        onClick?.(e);
        setOn(!on);
      }}
      {...props}
    >
      {children}
    </button>
  );
}

// 選ぶボタンの並び。type が single なら1つだけ、multiple ならいくつでも選べる。矢印キーで移れる
export function PiyoChipGroup({ type = 'single', value, defaultValue, onValueChange, className, children, ...props }) {
  const single = type === 'single';
  const [current, setCurrent] = useControllable(value, defaultValue ?? (single ? '' : []), onValueChange);
  return (
    <ToggleGroup.Root
      type={type}
      value={current}
      onValueChange={(next) => {
        if (single && !next) return;
        setCurrent(next);
      }}
      className={cx('piyo-chip-group', className)}
      {...props}
    >
      {children}
    </ToggleGroup.Root>
  );
}

// 並びの中の選ぶボタン
export function PiyoChipItem({ value, className, children, ...props }) {
  return (
    <ToggleGroup.Item value={value} className={cx('piyo-chip', className)} {...props}>
      {children}
    </ToggleGroup.Item>
  );
}

// 項目の指定(文字か { value, label })をそろえる
function toItem(item) {
  return typeof item === 'object' ? item : { value: String(item), label: item };
}

// タブ。items は項目の並び。つまみは選んだ項目へ滑る。中身は PiyoTabPanel で置く。className と style はタブの帯に付く。disabled で全体を無効にする
export function PiyoTabs({ items, value, defaultValue, onValueChange, disabled, className, style, children, ...props }) {
  const list = items.map(toItem);
  const [current, setCurrent] = useControllable(value, defaultValue ?? list[0]?.value, onValueChange);
  const index = Math.max(0, list.findIndex((i) => i.value === current));
  // 長押ししたまま動かしている間の、つまみを置く番号(動かしていないときは null)
  const [preview, setPreview] = useState(null);
  const listRef = useRef(null);
  const latest = useRef({ list, index, setCurrent });
  latest.current = { list, index, setCurrent };
  useEffect(() => dragSelect(listRef.current, {
    items: () => [...listRef.current.querySelectorAll('.piyo-tab')],
    onPreview: (i) => setPreview(i ?? latest.current.index),
    onCommit: (i) => {
      setPreview(null);
      latest.current.setCurrent(latest.current.list[i].value);
    },
    onCancel: () => setPreview(null),
  }), []);
  const shown = preview ?? index;
  return (
    <Tabs.Root value={current} onValueChange={setCurrent} style={{ display: 'contents' }} {...props}>
      <Tabs.List ref={listRef} className={cx('piyo-tabs', className)} style={{ '--piyo-tabs-n': list.length, '--piyo-tabs-i': shown, ...style }}>
        <span className="piyo-tabs-thumb" aria-hidden="true" />
        {list.map((item, i) => (
          <Tabs.Trigger key={item.value} value={item.value} className="piyo-tab" disabled={disabled || item.disabled} data-piyo-preview={preview !== null && i === shown ? '' : undefined}>
            {item.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {children}
    </Tabs.Root>
  );
}

// タブの中身(選んだ項目のときだけ出る)
export function PiyoTabPanel({ value, children, ...props }) {
  return (
    <Tabs.Content value={value} {...props}>
      {children}
    </Tabs.Content>
  );
}

// 押したときの動きを付けた任意の要素
export function PiyoPressable({ as: Tag = 'button', motion, className, style, ...props }) {
  const extra = Tag === 'button' ? { type: 'button' } : {};
  return <Tag {...extra} className={cx('piyo-pressable', className)} style={{ ...piyoPressStyle(motion), ...style }} {...props} />;
}

// 使う側の ref と、中で使う ref の両方に要素を渡す
function useMergedRef(inner, outer) {
  return useCallback((el) => {
    inner.current = el;
    if (typeof outer === 'function') return outer(el);
    if (outer) outer.current = el;
    return undefined;
  }, [inner, outer]);
}

// カード。onClick か onLongClick(長押し)を渡すと押せるカード(ボタン)になる。tone が primary なら主な色で塗ったカード
// 中身で高さが変わるとなめらかに変わる(animateSize={false} で外せる)
export function PiyoCard({ onClick, onLongClick, tone = 'default', animateSize = true, className, children, ref, ...props }) {
  const inner = useRef(null);
  const merged = useMergedRef(inner, ref);
  const long = useRef(onLongClick);
  long.current = onLongClick;
  const clickable = Boolean(onClick || onLongClick);
  const holdable = Boolean(onLongClick);
  useLayoutEffect(() => (animateSize ? piyoAnimateSize(inner.current) : undefined), [animateSize, clickable]);
  useEffect(() => (holdable ? piyoLongPress(inner.current, () => long.current?.()) : undefined), [holdable]);
  const names = cx('piyo-card', clickable && 'piyo-pressable', tone !== 'default' && `piyo-${tone}`, className);
  if (clickable) {
    return (
      <button type="button" ref={merged} onClick={onClick} className={names} {...props}>
        {children}
      </button>
    );
  }
  return (
    <div ref={merged} className={names} {...props}>
      {children}
    </div>
  );
}

// オンとオフを切り替えるスイッチ(トグルボタン)。checked を渡さなければ中で持つ(最初は defaultChecked)
// className と style は土台に、ほかの指定(disabled、aria-label、ref など)は中の input に付く
export function PiyoSwitch({ checked, defaultChecked = false, onCheckedChange, className, style, ...props }) {
  const [on, setOn] = useControllable(checked, defaultChecked, onCheckedChange);
  return (
    <span className={cx('piyo-switch', className)} style={style}>
      <input type="checkbox" role="switch" checked={on} onChange={(e) => setOn(e.target.checked)} {...props} />
      <span className="piyo-switch-thumb piyo-btn piyo-icon-btn" />
    </span>
  );
}

// 入力欄。leading と trailing は左右の印、multiline で複数行、shape は medium か pill、minHeight は最小の高さ(px)
// className と style は入力欄の面に、ほかの指定(placeholder、disabled、type、ref など)は中の input か textarea に付く
export function PiyoTextField({ value, defaultValue = '', onValueChange, multiline = false, leading, trailing, shape = 'medium', minHeight, className, style, ref, ...props }) {
  const [text, setText] = useControllable(value, defaultValue, onValueChange);
  const inner = useRef(null);
  const merged = useMergedRef(inner, ref);
  const Tag = multiline ? 'textarea' : 'input';
  // 印や余白を押したときも、文字を入れる所にフォーカスする(印の中のボタンなどはそのまま)
  const focus = (e) => {
    if (e.target === inner.current || e.target.closest('button, a, input, textarea, select')) return;
    e.preventDefault();
    inner.current.focus();
  };
  return (
    <div className={cx('piyo-field', shape === 'pill' && 'piyo-pill', className)} style={{ ...(minHeight && { minHeight }), ...style }} onMouseDown={focus}>
      {leading != null && <span className="piyo-field-side">{leading}</span>}
      <Tag ref={merged} className="piyo-field-input" value={text} onChange={(e) => setText(e.target.value)} {...props} />
      {trailing != null && <span className="piyo-field-side">{trailing}</span>}
    </div>
  );
}

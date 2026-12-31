// トークンを CSS 変数にする

import { flatten } from '../lib/tokens.js';
import { generateRoles, isRef, refName } from '../generate-colors/rules.js';
import { toHex } from '../generate-colors/color.js';

// camelCase を kebab-case にする
function kebab(s) {
  return s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

// 数値を短く書く
function num(n) {
  return String(Math.round(n * 10000) / 10000);
}

// 割合を % にする
function pct(n) {
  return `${num(n * 100)}%`;
}

// 変数名を作る
function varName(prefix, path) {
  return `--${prefix}-${path.map(kebab).join('-')}`;
}

// スタイル用の色ルールを CSS の式にする(mix と alpha だけ使える)
export function colorToCss(expr, prefix) {
  if (typeof expr === 'string') return isRef(expr) ? `var(--${prefix}-color-${kebab(refName(expr))})` : expr.toLowerCase();
  if (expr.oklch || expr.over || expr.contrast) throw new Error(`スタイルの色に oklch / over / contrast は使えない: ${JSON.stringify(expr)}`);
  let css;
  if (expr.from != null) css = colorToCss(expr.from, prefix);
  else if (expr.mix) css = `color-mix(in srgb, ${colorToCss(expr.mix[0], prefix)} ${pct(expr.mix[2])}, ${colorToCss(expr.mix[1], prefix)})`;
  else throw new Error(`色のルールに from / mix がない: ${JSON.stringify(expr)}`);
  if (expr.alpha != null) css = `color-mix(in srgb, ${css} ${pct(expr.alpha)}, transparent)`;
  return css;
}

// 影を CSS にする
function shadowToCss(layers, prefix) {
  return layers.map((s) => `${s.inset ? 'inset ' : ''}${num(s.x)}px ${num(s.y)}px ${num(s.blur)}px ${num(s.spread)}px ${colorToCss(s.color, prefix)}`).join(', ');
}

// 線形グラデーションを CSS にする
function gradientToCss(g, prefix) {
  return `linear-gradient(${num(g.angle)}deg, ${g.stops.map((s) => `${colorToCss(s.color, prefix)} ${pct(s.at)}`).join(', ')})`;
}

// 色付きの枠を、tone ごとの conic-gradient にする
function toneEdgeToCss(stops, tone, prefix, alpha = 1) {
  const t = `var(--${prefix}-color-${tone})`;
  const s = `var(--${prefix}-color-surface)`;
  // 1色(alpha が 1 未満なら透かす)
  const color = (p) => {
    const c = `color-mix(in srgb, ${t} ${pct(p.amount)}, ${s})`;
    return alpha < 1 ? `color-mix(in srgb, ${c} ${pct(alpha)}, transparent)` : c;
  };
  return `conic-gradient(from 0deg, ${stops.map((p) => `${color(p)} ${num(p.angle)}deg`).join(', ')})`;
}

// 色以外の値を CSS にする
function valueToCss(token, prefix) {
  const v = token.$value;
  switch (token.$type) {
    case 'dimension': return `${num(v)}px`;
    case 'duration': return `${num(v)}ms`;
    case 'number': return num(v);
    case 'fontSize': return `${num(v)}px`;
    case 'fontWeight': return String(v);
    case 'cubicBezier': return `cubic-bezier(${v.map(num).join(', ')})`;
    case 'fontFamily': return v.map((f) => (/^(sans-serif|serif|monospace|system-ui)$/.test(f) ? f : `"${f}"`)).join(', ');
    case 'color': return colorToCss(v, prefix);
    case 'shadow': return shadowToCss(v, prefix);
    case 'gradient': return gradientToCss(v, prefix);
    default: throw new Error(`CSS にできない型: ${token.$type}`);
  }
}

// グラデーションの色を1つずつの変数にする(部品の側で塗りの濃さを掛けて組み立てるため)
function stopDecls(path, g, prefix) {
  return [
    [varName(prefix, [...path, 'angle']), `${num(g.angle)}deg`],
    ...g.stops.map((s, i) => [varName(prefix, [...path, String(i)]), colorToCss(s.color, prefix)]),
  ];
}

// 主な操作のグラデーションの色の数(色の少ない塗りは、最後の色でうめる)
const TONE_STOPS = 4;

// 主な操作の色の並びを、同じ数の変数にする
function toneStopDecls(path, colors, prefix) {
  if (colors.length > TONE_STOPS) throw new Error(`主な操作の色は ${TONE_STOPS} つまで: ${colors.join(', ')}`);
  return Array.from({ length: TONE_STOPS }, (_, i) => [varName(prefix, [...path, String(i)]), colors[Math.min(i, colors.length - 1)]]);
}

// 主な操作の色の位置を変数にする(始まりは 0% なので書かない)
function toneAtDecls(at, prefix) {
  return Array.from({ length: TONE_STOPS - 1 }, (_, i) => [varName(prefix, ['glass', 'tone', 'at', String(i + 1)]), pct(at[i + 1] ?? 1)]);
}

// 宣言の並びをブロックにする
function block(comment, selector, decls) {
  return `/* ${comment} */\n${selector} {\n${decls.map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}\n`;
}

// 色の役割を宣言の並びにする
function paletteDecls(semantic, input, prefix) {
  const { roles, edgeStops } = generateRoles(semantic, input);
  const decls = Object.entries(roles).map(([k, c]) => [varName(prefix, ['color', k]), toHex(c)]);
  edgeStops.slice(0, -1).forEach((s, i) => decls.push([varName(prefix, ['color', 'edge', String(i)]), toHex(s.color)]));
  return decls;
}

// Glass の宣言の並びを作る
function glassDecls(glass, semantic, prefix) {
  const decls = [];
  for (const [path, token] of flatten(glass)) {
    if (token.$type === 'toneStops') {
      for (const tone of ['primary', 'danger']) decls.push([varName(prefix, [...path, tone]), toneEdgeToCss(token.$value, tone, prefix)]);
    } else {
      decls.push([varName(prefix, path), valueToCss(token, prefix)]);
    }
  }
  const stops = semantic.color.edgeStops.$value.stops;
  const edge = [...stops.map((s, i) => `var(--${prefix}-color-edge-${i}) ${num(s.angle)}deg`), `var(--${prefix}-color-edge-0) 360deg`];
  decls.push([varName(prefix, ['glass', 'edge']), `conic-gradient(from 0deg, ${edge.join(', ')})`]);
  // 塗りの濃さを掛けるための、色ごとの変数
  for (const name of ['frost', 'card']) decls.push(...stopDecls(['glass', name, 'fill'], glass.glass[name].fill.$value, prefix));
  const toneVar = (name) => `var(${varName(prefix, ['glass', 'tone', name])})`;
  decls.push(...toneAtDecls([], prefix));
  decls.push(...toneStopDecls(['glass', 'tone', 'primaryFill'], [toneVar('primaryFill')], prefix));
  decls.push(...toneStopDecls(['glass', 'tone', 'primaryFillHover'], [toneVar('primaryFillHover')], prefix));
  decls.push(...toneStopDecls(['glass', 'card', 'primaryFill'], glass.glass.card.primaryFill.$value.stops.map((s) => colorToCss(s.color, prefix)), prefix));
  // オンのスイッチに重ねる塗り(toneFill を持つプリセットは toneFillDecls で上書きする)
  decls.push(...toneStopDecls(['glass', 'switch', 'onFill'], ['transparent'], prefix));
  // 入力欄の塗り(枠の色の並びを混ぜないときの割合。混ぜるプリセットは sheenDecls で上書きする)
  if (glass.glass.field) {
    decls.push([varName(prefix, ['glass', 'field', 'baseRatio']), '1']);
    decls.push([varName(prefix, ['glass', 'field', 'sheenRatio']), '0']);
  }
  // タブのつまみの枠(選んだ色の枠を blend だけ透かして、通常の枠に重ねる)
  const blend = glass.glass.tabs?.thumbEdgeBlend?.$value;
  if (blend !== undefined) {
    const tone = toneEdgeToCss(glass.glass.tone.edge.$value, 'primary', prefix, blend);
    decls.push([varName(prefix, ['glass', 'tabs', 'thumbEdge']), `${tone}, var(--${prefix}-glass-edge)`]);
  }
  return decls;
}

// 枠の色の並びを主な操作にも使うプリセットの、入力欄の塗りの変数を作る(Glass は並びを薄く混ぜ、Plain は真ん中の色)
function sheenDecls(t, prefix) {
  const n = t.semantic.color.edgeStops.$value.stops.length;
  // 枠の色(最後は始まりの色に戻る)
  const edge = (i) => `var(--${prefix}-color-edge-${i % n})`;
  return [
    [`--${prefix}-glass-field-base-ratio`, '0.5'],
    [`--${prefix}-glass-field-sheen-ratio`, '1.2'],
    [`--${prefix}-plain-field-color`, edge(Math.floor((n + 1) / 2))],
  ];
}

// プリセットの toneFill から、主な操作の塗りの変数を作る(Glass はグラデーション、Plain は真ん中の色)
function toneFillDecls(t, { toneFill: colors, toneFillAt: at, switchFill }, prefix) {
  const angle = t.styles.glass.glass.tone.fillAngle.$value;
  const darken = t.styles.glass.glass.tone.hoverDarken.$value;
  const middle = colors[Math.floor(colors.length / 2)];
  const decls = [
    [`--${prefix}-plain-tone-primary-fill`, middle],
    [`--${prefix}-plain-tone-primary-fill-hover`, `color-mix(in srgb, black ${Math.round(darken * 100)}%, ${middle})`],
    [`--${prefix}-plain-switch-on-color`, middle],
  ];
  if (colors.length < 2) return decls;
  const shade = `linear-gradient(rgb(0 0 0 / ${darken}), rgb(0 0 0 / ${darken}))`;
  // 色の並びを斜めのグラデーションにする
  const slant = (list) => `linear-gradient(${angle}deg, ${list.map((c, i) => (at && at.length === list.length ? `${c} ${Math.round(at[i] * 1000) / 10}%` : c)).join(', ')})`;
  const gradient = slant(colors);
  return [...decls, [`--${prefix}-glass-tone-primary-fill`, gradient], [`--${prefix}-glass-tone-primary-fill-hover`, `${shade}, ${gradient}`], [`--${prefix}-glass-card-primary-fill`, gradient],
    ...toneAtDecls(at ?? colors.map((_, i) => i / (colors.length - 1)), prefix),
    ...toneStopDecls(['glass', 'tone', 'primaryFill'], colors, prefix),
    ...toneStopDecls(['glass', 'tone', 'primaryFillHover'], colors.map((c) => `color-mix(in srgb, black ${pct(darken)}, ${c})`), prefix),
    ...toneStopDecls(['glass', 'card', 'primaryFill'], colors, prefix),
    ...toneStopDecls(['glass', 'switch', 'onFill'], switchFill ?? colors, prefix),
    [`--${prefix}-glass-switch-on-tint`, `var(--${prefix}-glass-field-tint)`]];
}

// CSS ファイルの中身を作る
export function buildCss(t) {
  const prefix = t.config.cssPrefix;
  const attr = t.config.dataAttribute;
  const coreDecls = [...flatten(t.primitives), ...flatten(t.effects)].map(([p, tok]) => [varName(prefix, p), valueToCss(tok, prefix)]);
  const [first, ...rest] = Object.entries(t.presets);
  const parts = [
    `/* ${t.config.name} トークン(自動生成。手で書き換えない。元は tokens/) */\n`,
    block('共通', ':root', coreDecls),
    block(`色: ${first[0]}(既定)`, `:root, [data-${attr}-palette="${first[0]}"]`, paletteDecls(t.semantic, first[1], prefix)),
    ...rest.map(([name, p]) => block(`色: ${name}`, `[data-${attr}-palette="${name}"]`, paletteDecls(t.semantic, p, prefix))),
    block('Plain', ':root', flatten(t.styles.plain).map(([p, tok]) => [varName(prefix, p), valueToCss(tok, prefix)])),
    block('Glass', `:root, [data-${attr}-style="glass"], [data-${attr}-palette]`, glassDecls(t.styles.glass, t.semantic, prefix)),
    ...Object.entries(t.presets).filter(([, p]) => p.toneUsesEdge).map(([name]) =>
      block(`${name}: 色付きの枠も枠の色の並びにする`, `[data-${attr}-palette="${name}"]`, [
        [`--${prefix}-glass-tone-edge-primary`, `var(--${prefix}-glass-edge)`],
        [`--${prefix}-glass-tabs-thumb-edge`, `var(--${prefix}-glass-edge)`],
        ...sheenDecls(t, prefix),
      ])),
    ...Object.entries(t.presets).filter(([, p]) => p.toneFill).map(([name, p]) =>
      block(`${name}: 主な操作の塗りをグラデーションにする(押したときは少し暗く。Plain は真ん中の色)`, `[data-${attr}-palette="${name}"]`, toneFillDecls(t, p, prefix))),
  ];
  return parts.join('\n');
}

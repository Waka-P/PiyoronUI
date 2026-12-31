// すりガラスの具合(塗りの濃さと後ろのぼかし)を CSS 変数で変える

// 塗りの濃さ(0〜1。1 が元の濃さ、0 で塗らない)と、ぼかしの強さ(px。0 でぼかさない)を CSS 変数の組にする
export function piyoGlassStyle({ fillOpacity, backdropBlur } = {}) {
  const vars = {};
  if (fillOpacity != null) vars['--piyo-glass-fill-opacity'] = String(Math.min(1, Math.max(0, fillOpacity)));
  if (backdropBlur != null) vars['--piyo-glass-backdrop-blur'] = `${Math.max(0, backdropBlur)}px`;
  return vars;
}

// 要素と、その中の部品のすりガラスの具合を変える
export function setPiyoGlass(element, glass = {}) {
  Object.entries(piyoGlassStyle(glass)).forEach(([name, value]) => element.style.setProperty(name, value));
}

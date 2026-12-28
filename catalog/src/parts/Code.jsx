// コードの表示(色分けとコピーのボタン)

import { useState } from 'react';
import { PiyoButton } from 'piyoron-ui/react';
import { Icon } from './Icon.jsx';

// 色分けする並び(上から順に試す)
const TOKEN = new RegExp([
  '(\\/\\/[^\\n]*|<!--[\\s\\S]*?-->|\\/\\*[\\s\\S]*?\\*\\/)', // 1 注釈
  '("[^"\\n]*"|\'[^\'\\n]*\'|`[^`]*`)', // 2 文字列
  '(<\\/?[A-Za-z][\\w.-]*|\\/?>)', // 3 タグ
  '\\b(import|from|export|const|let|function|return|new|true|false|null|undefined)\\b', // 4 予約語
  '([A-Za-z_][\\w-]*)(?==)', // 5 属性
].join('|'), 'g');

// 種類ごとのクラス名(TOKEN の括弧の順)
const KINDS = ['comment', 'string', 'tag', 'keyword', 'attr'];

// コードを色分けした要素の並びにする
function highlight(code) {
  const out = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const kind = KINDS[m.slice(1).findIndex((g) => g !== undefined)];
    out.push(<span key={m.index} className={`tok-${kind}`}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

// コードの箱。copy を false にするとコピーのボタンを出さない
export function Code({ code, copy = true }) {
  const [copied, setCopied] = useState(false);
  const text = code.trim();
  // 中身をコピーして、少しの間「コピーした」にする
  const onCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="code">
      <pre><code>{highlight(text)}</code></pre>
      {copy && (
        <PiyoButton
          className="code-copy"
          icon={<Icon name={copied ? 'check' : 'copy'} />}
          aria-label={copied ? 'コピーした' : 'コピー'}
          title={copied ? 'コピーした' : 'コピー'}
          size={32}
          iconSize={16}
          onClick={onCopy}
        />
      )}
    </div>
  );
}

// 見本の箱(上に動く見本、下に書き方)と、ページの部品

import { useState } from 'react';
import { PiyoTabs } from 'piyoron-ui/react';
import { Code } from './Code.jsx';

// 書き方の種類の表示名
const LANGS = { react: 'React', html: 'HTML', js: 'JS' };

// 見本の箱。code は { react, html, js } のどれか。stage を付けると、後ろに模様を敷いた広い場所になる。controls は見本の上に置く操作
export function Demo({ title, note, code, stage, controls, className, children }) {
  const kinds = Object.keys(code ?? {}).filter((k) => code[k]);
  const [lang, setLang] = useState(kinds[0]);
  return (
    <section className="demo">
      {title && <h3 className="demo-title">{title}</h3>}
      {note && <p className="demo-note">{note}</p>}
      {controls && <div className="demo-controls">{controls}</div>}
      <div className={['demo-preview', stage && 'stage', className].filter(Boolean).join(' ')}>{children}</div>
      {kinds.length > 0 && (
        <div className="demo-code">
          {kinds.length > 1 && (
            <PiyoTabs
              className="demo-langs"
              style={{ width: kinds.length * 88 }}
              items={kinds.map((k) => ({ value: k, label: LANGS[k] }))}
              value={lang}
              onValueChange={setLang}
            />
          )}
          <Code code={code[lang]} />
        </div>
      )}
    </section>
  );
}

// ページの頭(題名と短い説明)
export function PageHead({ group, title, lead }) {
  return (
    <header className="page-head">
      {group && <p className="page-group">{group}</p>}
      <h1 className="page-title">{title}</h1>
      {lead && <p className="page-lead">{lead}</p>}
    </header>
  );
}

// 見出し(ページの中のまとまり)
export function Heading({ children }) {
  return <h2 className="heading">{children}</h2>;
}

// 指定の一覧。rows は [名前, 型や値, 既定, 説明] の並び
export function Props({ title, rows }) {
  return (
    <div className="props">
      {title && <h3 className="demo-title">{title}</h3>}
      <div className="props-scroll">
        <table>
          <thead>
            <tr><th>名前</th><th>型・値</th><th>既定</th><th>説明</th></tr>
          </thead>
          <tbody>
            {rows.map(([name, type, def, desc]) => (
              <tr key={name}>
                <td><code>{name}</code></td>
                <td><code>{type}</code></td>
                <td>{def ? <code>{def}</code> : '—'}</td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 小さな説明の文字
export function Caption({ children }) {
  return <p className="caption">{children}</p>;
}

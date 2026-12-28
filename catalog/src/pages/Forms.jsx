// 入力の部品のページ(トグルボタン、入力欄)

import { useState } from 'react';
import { PiyoButton, PiyoSwitch, PiyoTextField } from 'piyoron-ui/react';
import { Caption, Demo, PageHead, Props } from '../parts/Demo.jsx';
import { Icon } from '../parts/Icon.jsx';

// ---------- トグルボタン ----------

// 名前つきのトグルの行(行のどこを押しても切り替わる)
function SwitchRow({ label, ...props }) {
  return (
    <label className="switch-row">
      <span>{label}</span>
      <PiyoSwitch {...props} />
    </label>
  );
}

// トグルボタンのページ
export function SwitchPage() {
  const [notify, setNotify] = useState(true);
  return (
    <>
      <PageHead group="部品" title="トグルボタン" lead="オンとオフを切り替えるスイッチ。土台は入力欄と同じ凹んだ面、ノブは円のボタンをそのまま小さくしたもの。" />

      <Demo
        title="オンとオフ"
        note="label で囲むと、行のどこを押しても切り替わる。オンの土台は塗りボタンに近い色になる。"
        code={{
          react: `
const [notify, setNotify] = useState(true);

<label>
  通知
  <PiyoSwitch checked={notify} onCheckedChange={setNotify} />
</label>`,
          html: `
<!-- JS は要らない -->
<label>
  通知
  <span class="piyo-switch">
    <input type="checkbox" role="switch" checked>
    <span class="piyo-switch-thumb piyo-btn piyo-icon-btn"></span>
  </span>
</label>`,
        }}
      >
        <SwitchRow label="通知" checked={notify} onCheckedChange={setNotify} />
        <SwitchRow label="自動で保存" />
        <Caption>通知: {notify ? 'オン' : 'オフ'}</Caption>
      </Demo>

      <Demo
        title="押せないとき"
        code={{
          react: `
<PiyoSwitch disabled aria-label="無効" />
<PiyoSwitch disabled defaultChecked aria-label="無効" />`,
          html: `
<span class="piyo-switch">
  <input type="checkbox" role="switch" aria-label="無効" disabled>
  <span class="piyo-switch-thumb piyo-btn piyo-icon-btn"></span>
</span>`,
        }}
      >
        <div className="row wrap">
          <PiyoSwitch disabled aria-label="無効(オフ)" />
          <PiyoSwitch disabled defaultChecked aria-label="無効(オン)" />
        </div>
      </Demo>

      <Props
        title="PiyoSwitch"
        rows={[
          ['checked', 'boolean', '', 'オンか(外で持つとき)'],
          ['defaultChecked', 'boolean', 'false', '最初の状態(中で持つとき)'],
          ['onCheckedChange', '(checked) => void', '', '切り替わったとき'],
          ['className / style', '', '', '土台に付く'],
          ['…', 'input の属性', '', 'disabled、name、aria-label、ref など、中の input に渡る'],
        ]}
      />
    </>
  );
}

// ---------- 入力欄 ----------

// 入力欄のページ
export function FieldPage() {
  const [name, setName] = useState('');
  const [query, setQuery] = useState('');
  return (
    <>
      <PageHead group="部品" title="入力欄" lead="文字を入れる欄。ガラスでは、内側の影で少し凹んで見える。書いている欄は、塗りが薄くなって枠が変わる。" />

      <Demo
        title="1行"
        code={{
          react: `
const [name, setName] = useState('');

<PiyoTextField value={name} onValueChange={setName} placeholder="名前" />`,
          html: '<label class="piyo-field"><input class="piyo-field-input" placeholder="名前"></label>',
        }}
      >
        <PiyoTextField className="full" value={name} onValueChange={setName} placeholder="名前" aria-label="名前" />
        <Caption>入力した文字: {name || 'なし'}</Caption>
      </Demo>

      <Demo
        title="左右に印を置く"
        note="leading が左、trailing が右。shape を pill にすると左右が丸くなる。"
        code={{
          react: `
<PiyoTextField shape="pill" leading={<SearchIcon />} placeholder="探す" />
<PiyoTextField inputMode="numeric" trailing="円" placeholder="金額" />`,
          html: `
<label class="piyo-field piyo-pill">
  <span class="piyo-field-side"><svg>…</svg></span>
  <input class="piyo-field-input" placeholder="探す">
</label>`,
        }}
      >
        <PiyoTextField
          className="full"
          shape="pill"
          value={query}
          onValueChange={setQuery}
          leading={<Icon name="search" />}
          trailing={query && <PiyoButton icon={<Icon name="close" />} size={28} iconSize={14} style={{ margin: 0 }} aria-label="消す" onClick={() => setQuery('')} />}
          placeholder="探す"
          aria-label="探す"
        />
        <PiyoTextField className="full" inputMode="numeric" trailing="円" placeholder="金額" aria-label="金額" />
      </Demo>

      <Demo
        title="複数行"
        code={{
          react: '<PiyoTextField multiline minHeight={96} placeholder="メモ" />',
          html: '<label class="piyo-field"><textarea class="piyo-field-input" rows="4" placeholder="メモ"></textarea></label>',
        }}
      >
        <PiyoTextField className="full" multiline minHeight={96} placeholder="メモ" aria-label="メモ" />
      </Demo>

      <Demo
        title="書けないとき"
        code={{
          react: '<PiyoTextField disabled placeholder="入力できない" />',
          html: '<label class="piyo-field"><input class="piyo-field-input" placeholder="入力できない" disabled></label>',
        }}
      >
        <PiyoTextField className="full" disabled placeholder="入力できない" aria-label="入力できない" />
      </Demo>

      <Props
        title="PiyoTextField"
        rows={[
          ['value', 'string', '', '入力した文字(外で持つとき)'],
          ['defaultValue', 'string', "''", '最初の文字(中で持つとき)'],
          ['onValueChange', '(value) => void', '', '文字が変わったとき'],
          ['multiline', 'boolean', 'false', '複数行にする'],
          ['minHeight', 'number(px)', '', '最小の高さ'],
          ['leading / trailing', 'ReactNode', '', '左右の印(アイコン、単位、ボタンなど)'],
          ['shape', "'medium' | 'pill'", "'medium'", '角の形'],
          ['className / style', '', '', '入力欄の面に付く'],
          ['…', 'input の属性', '', 'placeholder、disabled、type、ref など、中の input か textarea に渡る'],
        ]}
      />
    </>
  );
}

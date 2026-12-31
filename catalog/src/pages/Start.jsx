// はじめに(ライブラリの紹介、入れ方、最初の書き方)

import { useState } from 'react';
import { PiyoButton, PiyoCard, PiyoChipGroup, PiyoChipItem, PiyoSwitch, PiyoTabs } from 'piyoron-ui/react';
import { Code } from '../parts/Code.jsx';
import { Heading } from '../parts/Demo.jsx';
import { Icon } from '../parts/Icon.jsx';
import { go } from '../router.js';

// 部品のページへの案内
const TOUR = [
  ['button', 'ボタン', '文字だけ、アイコンつき、円のボタン'],
  ['chip', '選ぶボタン', '1つだけ選ぶ、いくつでも選ぶ'],
  ['tabs', 'タブ', 'つまみが滑るタブ。長押しで指を動かして選べる'],
  ['switch', 'トグルボタン', 'ノブが滑って、オンとオフを切り替える'],
  ['field', '入力欄', '1行、複数行、左右の印つき'],
  ['card', 'カード', '押せるカード、塗りカード、長押し'],
  ['modal', 'モーダル', '確認、入力、エラーを手前に出す'],
  ['menu', 'メニュー', 'ボタンから伸びて開く。ジニーの開き方も'],
  ['gourd', 'ひょうたん', '印が伸びて移る、丸いボタンの並び'],
  ['frost', 'すりガラス', '後ろがぼけて透ける。透け具合もぼかしも変えられる'],
  ['genie', 'ジニー', 'カードがボタンに吸い込まれる'],
];

// はじめにのページ
export function StartPage() {
  const [sort, setSort] = useState('new');
  const [tab, setTab] = useState('all');
  const [notify, setNotify] = useState(true);
  return (
    <>
      <header className="hero">
        <p className="page-group">Piyoron UI</p>
        <h1 className="hero-title">やわらかく動く、<br />ガラスみたいな UI 部品</h1>
        <p className="page-lead">Android(Jetpack Compose)版と同じ見た目と動きを、Web でも使える UI ライブラリ。CSS だけでも、JS や React と組み合わせても使える。</p>
        <div className="hero-actions">
          <PiyoButton tone="primary" onClick={() => go('button')}>部品を見る</PiyoButton>
          <a className="piyo-btn" href="https://www.npmjs.com/package/piyoron-ui" target="_blank" rel="noreferrer">npm<Icon name="external" /></a>
          <a className="piyo-btn" href="https://github.com/Waka-P/PiyoronUI" target="_blank" rel="noreferrer">GitHub<Icon name="external" /></a>
        </div>
      </header>

      <div className="hero-sample">
        <PiyoCard className="sample-card">
          <div className="sample-row">
            <span className="bold">今週のお知らせ</span>
            <PiyoButton icon={<Icon name="bell" />} aria-label="通知" size={36} iconSize={18} />
          </div>
          <PiyoTabs
            items={[{ value: 'all', label: 'すべて' }, { value: 'unread', label: '未読' }, { value: 'saved', label: '保存' }]}
            value={tab}
            onValueChange={setTab}
          />
          <PiyoChipGroup type="single" value={sort} onValueChange={setSort}>
            <PiyoChipItem value="new">新しい順</PiyoChipItem>
            <PiyoChipItem value="old">古い順</PiyoChipItem>
          </PiyoChipGroup>
          <label className="switch-row">
            <span>新しいお知らせを受け取る</span>
            <PiyoSwitch checked={notify} onCheckedChange={setNotify} />
          </label>
          <div className="sample-row end">
            <PiyoButton>あとで</PiyoButton>
            <PiyoButton tone="primary" icon={<Icon name="check" />}>確認した</PiyoButton>
          </div>
        </PiyoCard>
        <p className="caption">右上(スマホでは上)の切り替えで、スタイルと色がページ全体に効く。</p>
      </div>

      <Heading>入れる</Heading>
      <Code code="npm install piyoron-ui" />
      <p className="text">React 版を使うときは、<code>react</code>、<code>react-dom</code>、<code>@radix-ui/react-tabs</code>、<code>@radix-ui/react-toggle-group</code> も入れる。CSS と JS だけなら要らない。</p>

      <Heading>使う(React)</Heading>
      <Code code={`
import 'piyoron-ui/tokens.css';
import 'piyoron-ui/piyoron.css';
import { PiyoTheme, PiyoButton, PiyoCard } from 'piyoron-ui/react';

export function App() {
  return (
    <PiyoTheme preset="ocean" style="glass">
      <PiyoCard>お知らせ</PiyoCard>
      <PiyoButton tone="primary">確定</PiyoButton>
    </PiyoTheme>
  );
}`} />

      <Heading>使う(CSS と JS)</Heading>
      <Code code={`
<html data-piyoron-style="glass">
<link rel="stylesheet" href="node_modules/piyoron-ui/tokens.css">
<link rel="stylesheet" href="node_modules/piyoron-ui/piyoron.css">

<button class="piyo-btn piyo-primary">確定</button>
<div class="piyo-card">お知らせ</div>

<script type="module">
  // 押したときの動きと、色の切り替え
  import { setPiyoPreset } from 'piyoron-ui';
  setPiyoPreset('mint');
</script>`} />

      <div className="table-wrap">
        <table className="plain-table">
          <thead><tr><th>読み込むもの</th><th>中身</th></tr></thead>
          <tbody>
            <tr><td><code>piyoron-ui/tokens.css</code></td><td>色、角丸、動きの CSS 変数</td></tr>
            <tr><td><code>piyoron-ui/piyoron.css</code></td><td>部品の CSS(<code>.piyo-btn</code>、<code>.piyo-chip</code>、<code>.piyo-tabs</code>、<code>.piyo-card</code>、<code>.piyo-switch</code>、<code>.piyo-field</code>、<code>.piyo-modal</code> など)</td></tr>
            <tr><td><code>piyoron-ui</code></td><td>JS(色の切り替え、タブ、メニュー、モーダル、ひょうたん、ジニー、押したときの動き)</td></tr>
            <tr><td><code>piyoron-ui/react</code></td><td>React 版の部品</td></tr>
          </tbody>
        </table>
      </div>

      <Heading>部品を見る</Heading>
      <div className="tour">
        {TOUR.map(([id, title, desc]) => (
          <PiyoCard key={id} onClick={() => go(id)} className="tour-card">
            <span className="bold">{title}</span>
            <span className="caption">{desc}</span>
          </PiyoCard>
        ))}
      </div>
    </>
  );
}

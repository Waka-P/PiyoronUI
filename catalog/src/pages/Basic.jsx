// 基本の部品のページ(ボタン、選ぶボタン、タブ、カード、押したときの動き)

import { useState } from 'react';
import { PiyoButton, PiyoCard, PiyoChip, PiyoChipGroup, PiyoChipItem, PiyoPressable, PiyoTabPanel, PiyoTabs } from 'piyoron-ui/react';
import { Caption, Demo, Heading, PageHead, Props } from '../parts/Demo.jsx';
import { Icon } from '../parts/Icon.jsx';

// ---------- ボタン ----------

// ボタンのページ
export function ButtonPage() {
  const [count, setCount] = useState(0);
  // 押した回数を足す
  const add = () => setCount((c) => c + 1);
  return (
    <>
      <PageHead group="部品" title="ボタン" lead="押すと、乗せたときに少し大きく、押したときに少し縮む。大きさによらず縁が同じだけ動くので、大きいボタンでも動きすぎない。" />

      <Demo
        title="種類"
        note="tone で、ふつう、主な操作(primary)、取り消せない操作(danger)を分ける。"
        code={{
          react: `
<PiyoButton onClick={save}>保存</PiyoButton>
<PiyoButton tone="primary">確定</PiyoButton>
<PiyoButton tone="danger">削除</PiyoButton>`,
          html: `
<button class="piyo-btn">保存</button>
<button class="piyo-btn piyo-primary">確定</button>
<button class="piyo-btn piyo-danger">削除</button>`,
        }}
      >
        <div className="row wrap">
          <PiyoButton onClick={add}>保存</PiyoButton>
          <PiyoButton tone="primary" onClick={add}>確定</PiyoButton>
          <PiyoButton tone="danger" onClick={add}>削除</PiyoButton>
        </div>
        <Caption>押した回数: {count}</Caption>
      </Demo>

      <Demo
        title="アイコンつき"
        note="icon にアイコンの要素を渡すと、文字の前に並ぶ。"
        code={{
          react: `
<PiyoButton icon={<StarIcon />}>お気に入り</PiyoButton>
<PiyoButton tone="danger" icon={<TrashIcon />}>削除</PiyoButton>`,
          html: `
<button class="piyo-btn"><svg>…</svg>お気に入り</button>
<button class="piyo-btn piyo-danger"><svg>…</svg>削除</button>`,
        }}
      >
        <div className="row wrap">
          <PiyoButton icon={<Icon name="star" />}>お気に入り</PiyoButton>
          <PiyoButton tone="primary" icon={<Icon name="check" />}>決定</PiyoButton>
          <PiyoButton tone="danger" icon={<Icon name="trash" />}>削除</PiyoButton>
        </div>
      </Demo>

      <Demo
        title="円のボタン"
        note="文字がなくアイコンだけなら円になる。読み上げのために aria-label を付ける。size と iconSize で大きさを変えられる。"
        code={{
          react: `
<PiyoButton icon={<PlusIcon />} aria-label="追加" />
<PiyoButton icon={<CheckIcon />} aria-label="決定" tone="primary" />
<PiyoButton icon={<PlusIcon />} aria-label="追加" size={64} iconSize={30} />`,
          html: `
<button class="piyo-btn piyo-icon-btn" aria-label="追加"><svg>…</svg></button>
<button class="piyo-btn piyo-icon-btn" aria-label="追加"
  style="--piyo-btn-size: 64px; --piyo-btn-icon-size: 30px"><svg>…</svg></button>`,
        }}
      >
        <div className="row wrap">
          <PiyoButton icon={<Icon name="plus" />} aria-label="追加" size={64} iconSize={30} />
          <PiyoButton icon={<Icon name="plus" />} aria-label="追加" />
          <PiyoButton icon={<Icon name="check" />} aria-label="決定" tone="primary" />
          <PiyoButton icon={<Icon name="trash" />} aria-label="削除" tone="danger" />
        </div>
      </Demo>

      <Demo
        title="押せないとき"
        code={{
          react: '<PiyoButton disabled>無効</PiyoButton>',
          html: '<button class="piyo-btn" disabled>無効</button>',
        }}
      >
        <div className="row wrap">
          <PiyoButton disabled>無効</PiyoButton>
          <PiyoButton tone="primary" disabled>無効</PiyoButton>
        </div>
      </Demo>

      <Props
        title="PiyoButton"
        rows={[
          ['tone', "'default' | 'primary' | 'danger'", "'default'", '色の種類'],
          ['icon', 'ReactNode', '', '文字の前に置くアイコン。文字がなければ円のボタンになる'],
          ['size', 'number(px)', '38', '円のボタンの大きさ'],
          ['iconSize', 'number(px)', '', '円のボタンのアイコンの大きさ'],
          ['…', 'button の属性', '', 'onClick、disabled、aria-label など、そのまま button に渡る'],
        ]}
      />
      <p className="text">見た目は小さくても、押せる範囲は Android 版と同じく 48px 取る。</p>
    </>
  );
}

// ---------- 選ぶボタン ----------

// 選ぶボタンのページ
export function ChipPage() {
  const [sort, setSort] = useState('new');
  const [kinds, setKinds] = useState(['image']);
  const [fav, setFav] = useState(false);
  return (
    <>
      <PageHead group="部品" title="選ぶボタン" lead="選択肢から選ぶための、小さな丸いボタン。並びの中は矢印キーでも移れる。" />

      <Demo
        title="1つだけ選ぶ"
        code={{
          react: `
const [sort, setSort] = useState('new');

<PiyoChipGroup type="single" value={sort} onValueChange={setSort}>
  <PiyoChipItem value="new">新しい順</PiyoChipItem>
  <PiyoChipItem value="old">古い順</PiyoChipItem>
  <PiyoChipItem value="popular">人気順</PiyoChipItem>
</PiyoChipGroup>`,
          html: `
<div class="piyo-chip-group" role="radiogroup">
  <button class="piyo-chip" role="radio" aria-checked="true">新しい順</button>
  <button class="piyo-chip" role="radio" aria-checked="false">古い順</button>
</div>`,
        }}
      >
        <PiyoChipGroup type="single" value={sort} onValueChange={setSort}>
          <PiyoChipItem value="new">新しい順</PiyoChipItem>
          <PiyoChipItem value="old">古い順</PiyoChipItem>
          <PiyoChipItem value="popular">人気順</PiyoChipItem>
        </PiyoChipGroup>
        <Caption>選んでいるもの: {sort}</Caption>
      </Demo>

      <Demo
        title="いくつでも選ぶ"
        code={{
          react: `
const [kinds, setKinds] = useState(['image']);

<PiyoChipGroup type="multiple" value={kinds} onValueChange={setKinds}>
  <PiyoChipItem value="doc">文書</PiyoChipItem>
  <PiyoChipItem value="image">画像</PiyoChipItem>
  <PiyoChipItem value="video">動画</PiyoChipItem>
</PiyoChipGroup>`,
          html: `
<div class="piyo-chip-group">
  <button class="piyo-chip" aria-pressed="false">文書</button>
  <button class="piyo-chip" aria-pressed="true">画像</button>
  <button class="piyo-chip" aria-pressed="false">動画</button>
</div>`,
        }}
      >
        <PiyoChipGroup type="multiple" value={kinds} onValueChange={setKinds}>
          <PiyoChipItem value="doc">文書</PiyoChipItem>
          <PiyoChipItem value="image">画像</PiyoChipItem>
          <PiyoChipItem value="video">動画</PiyoChipItem>
        </PiyoChipGroup>
        <Caption>選んでいるもの: {kinds.length ? kinds.join('、') : 'なし'}</Caption>
      </Demo>

      <Demo
        title="1つで使う"
        note="押すたびに選ぶ・外すを切り替える。"
        code={{
          react: `
<PiyoChip selected={fav} onSelectedChange={setFav}>
  <StarIcon />お気に入りだけ
</PiyoChip>`,
          html: '<button class="piyo-chip" aria-pressed="false"><svg>…</svg>お気に入りだけ</button>',
        }}
      >
        <PiyoChip selected={fav} onSelectedChange={setFav}><Icon name="star" />お気に入りだけ</PiyoChip>
      </Demo>

      <Demo
        title="押せないとき"
        code={{ react: `
<PiyoChipGroup type="single" defaultValue="selected" disabled>
  <PiyoChipItem value="off">選べない</PiyoChipItem>
  <PiyoChipItem value="selected">選択中</PiyoChipItem>
</PiyoChipGroup>` }}
      >
        <PiyoChipGroup type="single" defaultValue="b" disabled>
          <PiyoChipItem value="a">選べない</PiyoChipItem>
          <PiyoChipItem value="b">選択中</PiyoChipItem>
        </PiyoChipGroup>
      </Demo>

      <Props
        title="PiyoChipGroup"
        rows={[
          ['type', "'single' | 'multiple'", "'single'", '1つだけか、いくつでも選べるか'],
          ['value', 'string | string[]', '', '選んでいる値(外で持つとき)'],
          ['defaultValue', 'string | string[]', '', '最初の値(中で持つとき)'],
          ['onValueChange', '(value) => void', '', '選んだものが変わったとき'],
          ['disabled', 'boolean', 'false', '全部押せなくする'],
        ]}
      />
      <Props
        title="PiyoChipItem"
        rows={[['value', 'string', '', 'この選択肢の値']]}
      />
      <Props
        title="PiyoChip"
        rows={[
          ['selected', 'boolean', '', '選んでいるか(外で持つとき)'],
          ['defaultSelected', 'boolean', 'false', '最初の状態(中で持つとき)'],
          ['onSelectedChange', '(selected) => void', '', '切り替わったとき'],
        ]}
      />
    </>
  );
}

// ---------- タブ ----------

// タブのページ
export function TabsPage() {
  const [kind, setKind] = useState('all');
  const [view, setView] = useState('今日');
  return (
    <>
      <PageHead group="部品" title="タブ" lead="選んだ項目へ、つまみが滑って移る。押す、矢印キーのほか、長押ししたまま指を動かして選べる(離した所で選ぶ。外で離すと取り消し)。" />

      <Demo
        title="中身を切り替える"
        code={{
          react: `
const [kind, setKind] = useState('all');

<PiyoTabs
  items={[
    { value: 'all', label: 'すべて' },
    { value: 'unread', label: '未読' },
    { value: 'saved', label: '保存' },
  ]}
  value={kind}
  onValueChange={setKind}
>
  <PiyoTabPanel value="all">すべてのお知らせ</PiyoTabPanel>
  <PiyoTabPanel value="unread">未読のお知らせ</PiyoTabPanel>
  <PiyoTabPanel value="saved">保存したお知らせ</PiyoTabPanel>
</PiyoTabs>`,
          html: `
<div class="piyo-tabs" role="tablist">
  <span class="piyo-tabs-thumb"></span>
  <button class="piyo-tab">すべて</button>
  <button class="piyo-tab">未読</button>
  <button class="piyo-tab">保存</button>
</div>`,
          js: `
import { PiyoTabs } from 'piyoron-ui';

// つまみの位置、矢印キー、長押しの選び方を付ける
new PiyoTabs(document.querySelector('.piyo-tabs'), {
  selected: 0,
  onSelect: (index) => console.log(index),
});`,
        }}
      >
        <PiyoTabs
          items={[{ value: 'all', label: 'すべて' }, { value: 'unread', label: '未読' }, { value: 'saved', label: '保存' }]}
          value={kind}
          onValueChange={setKind}
          style={{ width: '100%' }}
        >
          <PiyoTabPanel value="all"><PiyoCard>すべてのお知らせ(12件)</PiyoCard></PiyoTabPanel>
          <PiyoTabPanel value="unread"><PiyoCard>未読のお知らせ(3件)</PiyoCard></PiyoTabPanel>
          <PiyoTabPanel value="saved"><PiyoCard>保存したお知らせ(1件)</PiyoCard></PiyoTabPanel>
        </PiyoTabs>
      </Demo>

      <Demo
        title="幅を決める"
        note="文字だけの並びでも作れる。幅は style や className で決める。"
        code={{
          react: `
<PiyoTabs
  items={['今日', '今週', '今月']}
  value={view}
  onValueChange={setView}
  style={{ width: '70%' }}
/>`,
        }}
      >
        <PiyoTabs items={['今日', '今週', '今月']} value={view} onValueChange={setView} style={{ width: '70%' }} />
      </Demo>

      <Demo
        title="押せないとき"
        note="disabled で全体を、項目の disabled でその項目だけを押せなくする。"
        code={{
          react: `
<PiyoTabs items={['今日', '今週', '今月']} disabled />
<PiyoTabs items={[{ value: 'day', label: '今日' }, { value: 'week', label: '今週', disabled: true }]} />`,
        }}
      >
        <PiyoTabs items={['今日', '今週', '今月']} disabled style={{ width: '70%' }} />
        <PiyoTabs items={[{ value: 'day', label: '今日' }, { value: 'week', label: '今週', disabled: true }]} style={{ width: '70%' }} />
      </Demo>

      <Props
        title="PiyoTabs"
        rows={[
          ['items', "(string | { value, label, disabled })[]", '', '項目の並び'],
          ['value', 'string', '', '選んでいる項目(外で持つとき)'],
          ['defaultValue', 'string', '先頭の項目', '最初の項目(中で持つとき)'],
          ['onValueChange', '(value) => void', '', '選んだ項目が変わったとき'],
          ['disabled', 'boolean', 'false', '全体を押せなくする'],
          ['children', 'PiyoTabPanel', '', '項目ごとの中身'],
        ]}
      />
      <Props title="PiyoTabPanel" rows={[['value', 'string', '', 'この中身を出す項目']]} />
    </>
  );
}

// ---------- カード ----------

// カードのページ
export function CardPage() {
  const [opened, setOpened] = useState(0);
  const [held, setHeld] = useState(0);
  const [more, setMore] = useState(false);
  return (
    <>
      <PageHead group="部品" title="カード" lead="中身を縦に並べる面。角の丸みは、カードの大きさに合わせて自動で決まる。" />

      <Demo
        title="カード"
        code={{
          react: `
<PiyoCard>
  <strong>お知らせ</strong>
  <p>明日の予定が1件あります</p>
</PiyoCard>`,
          html: '<div class="piyo-card">…</div>',
        }}
      >
        <PiyoCard style={{ width: '100%' }}>
          <span className="bold">お知らせ</span>
          <Caption>ガラスでは、斜めのグラデーション、薄い枠、線状の影で描く</Caption>
        </PiyoCard>
      </Demo>

      <Demo
        title="押せるカード"
        note="onClick を渡すと button になり、ボタンと同じ押したときの動きが付く。"
        code={{
          react: `
<PiyoCard onClick={open}>
  <strong>押せるカード</strong>
</PiyoCard>`,
          html: '<button class="piyo-card piyo-pressable">…</button>',
        }}
      >
        <PiyoCard onClick={() => setOpened((n) => n + 1)} style={{ width: '100%' }}>
          <span className="bold">押せるカード</span>
          <Caption>押した回数: {opened}</Caption>
        </PiyoCard>
      </Demo>

      <Demo
        title="塗りカード"
        note="tone を primary にすると、主な色で塗る。中の文字も合わせて変わる。"
        code={{
          react: '<PiyoCard tone="primary">今日の予定</PiyoCard>',
          html: '<div class="piyo-card piyo-primary">今日の予定</div>',
        }}
      >
        <PiyoCard tone="primary" style={{ width: '100%' }}>
          <span className="bold">今日の予定</span>
          <span>10:00 打ち合わせ</span>
        </PiyoCard>
      </Demo>

      <Demo
        title="長押し"
        note="onLongClick を渡すと長押しも受ける。キーボードではメニューキーか Shift+F10。"
        code={{
          react: '<PiyoCard onClick={open} onLongClick={showMenu}>…</PiyoCard>',
          js: `
import { piyoLongPress } from 'piyoron-ui';

const stop = piyoLongPress(cardElement, () => showMenu());`,
        }}
      >
        <PiyoCard onClick={() => {}} onLongClick={() => setHeld((n) => n + 1)} style={{ width: '100%' }}>
          <span className="bold">長押しできるカード</span>
          <Caption>長押しした回数: {held}</Caption>
        </PiyoCard>
      </Demo>

      <Demo
        title="中身で高さが変わる"
        note="中身が増えたり減ったりすると、高さがなめらかに変わる。animateSize={false} で外せる。"
        code={{
          react: `
<PiyoCard onClick={() => setMore(!more)}>
  <strong>詳しく</strong>
  {more && <p>…</p>}
</PiyoCard>`,
          js: `
import { piyoAnimateSize } from 'piyoron-ui';

const stop = piyoAnimateSize(cardElement);`,
        }}
      >
        <PiyoCard onClick={() => setMore((m) => !m)} aria-expanded={more} style={{ width: '100%' }}>
          <span className="bold">{more ? '閉じる' : '詳しく'}</span>
          {more && <Caption>場所は2階の会議室。資料は前の日までに共有する。終わったら、決まったことをお知らせに載せる。</Caption>}
        </PiyoCard>
      </Demo>

      <Props
        title="PiyoCard"
        rows={[
          ['tone', "'default' | 'primary'", "'default'", '塗りの種類'],
          ['onLongClick', '() => void', '', '長押ししたとき。渡すと押せるカードになる'],
          ['animateSize', 'boolean', 'true', '中身で高さが変わるとき、なめらかに変える'],
          ['onClick', '() => void', '', '渡すと押せるカード(button)になる'],
          ['…', 'div の属性', '', 'className、style などはそのまま渡る'],
        ]}
      />
    </>
  );
}

// ---------- 押したときの動き ----------

// 大きく、ゆっくり動く押したときの動き
const BIG_SLOW_PRESS = { hoverGrow: 6, activeShrink: 5, touchShrink: 8, hoverDuration: 320, activeDuration: 160 };

// 押したときの動きのページ
export function PressPage() {
  const [tapped, setTapped] = useState(0);
  // 押した回数を足す
  const count = () => setTapped((n) => n + 1);
  return (
    <>
      <PageHead group="部品" title="押したときの動き" lead="ボタンと同じ「乗せると大きく、押すと縮む」動きを、どの要素にも付けられる。量は倍率ではなく px で決める。" />

      <Demo
        title="任意の要素に付ける"
        code={{
          react: `
<PiyoPressable as="div" role="button" tabIndex={0} onClick={open}>
  既定
</PiyoPressable>

<PiyoPressable
  as="div"
  motion={{ hoverGrow: 6, activeShrink: 5, touchShrink: 8, hoverDuration: 320, activeDuration: 160 }}
>
  大きめ・ゆっくり
</PiyoPressable>`,
          html: `
<div class="piyo-pressable" role="button" tabindex="0">既定</div>`,
          js: `
import { setPiyoPress } from 'piyoron-ui';

// .piyo-pressable と、動きの CSS 変数を付ける
setPiyoPress(element, { hoverGrow: 6, touchShrink: 8 });`,
        }}
      >
        <div className="row wrap" style={{ gap: 16 }}>
          <PiyoPressable as="div" role="button" tabIndex={0} className="press-tile" onClick={count}>既定</PiyoPressable>
          <PiyoPressable as="div" role="button" tabIndex={0} className="press-tile" motion={BIG_SLOW_PRESS} onClick={count}>大きめ・ゆっくり</PiyoPressable>
        </div>
        <Caption>押した回数: {tapped}</Caption>
      </Demo>

      <Heading>動きの量と速さ</Heading>
      <p className="text">CSS 変数で変える。要素に付ければその要素だけ、先祖(テーマの要素など)に付ければ中の部品すべてが変わる。React では <code>{'<PiyoTheme pressMotion={...}>'}</code> でも渡せる。</p>
      <div className="table-wrap">
        <table className="plain-table">
          <thead><tr><th>変数</th><th>JS の名前</th><th>意味</th><th>既定</th></tr></thead>
          <tbody>
            <tr><td><code>--piyo-press-hover-grow</code></td><td><code>hoverGrow</code></td><td>マウスを乗せたときに大きくなる量</td><td>1.5px</td></tr>
            <tr><td><code>--piyo-press-active-shrink</code></td><td><code>activeShrink</code></td><td>マウスで押したときに縮む量</td><td>1.1px</td></tr>
            <tr><td><code>--piyo-press-touch-shrink</code></td><td><code>touchShrink</code></td><td>指で押したときに縮む量</td><td>1.5px</td></tr>
            <tr><td><code>--piyo-press-hover-duration</code></td><td><code>hoverDuration</code></td><td>乗せたとき、戻るときの長さ</td><td>180ms</td></tr>
            <tr><td><code>--piyo-press-active-duration</code></td><td><code>activeDuration</code></td><td>押したときの長さ</td><td>70ms</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

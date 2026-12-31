// 動きのある部品のページ(メニュー、ひょうたん、ひょうたんとパネル、ジニー)

import { useRef, useState } from 'react';
import {
  PiyoButton, PiyoCard, PiyoChipGroup, PiyoChipItem, PiyoGenie, PiyoGourdPanel, PiyoGourdTabs,
  PiyoMenu, PiyoMenuDivider, PiyoMenuGroup, PiyoMenuItem, usePiyoMenu,
} from 'piyoron-ui/react';
import { Caption, Demo, PageHead, Props } from '../parts/Demo.jsx';
import { Icon } from '../parts/Icon.jsx';

// 文字の並びから作る、1つだけ選ぶ選ぶボタン
function Choice({ items, value, onChange }) {
  return (
    <PiyoChipGroup type="single" value={value} onValueChange={onChange}>
      {Object.entries(items).map(([v, label]) => <PiyoChipItem key={v} value={v}>{label}</PiyoChipItem>)}
    </PiyoChipGroup>
  );
}

// ---------- メニュー ----------

// 開閉の動きの表示名
const TRANSITIONS = { fade: 'フェード', scale: '拡大', genie: 'ジニー', none: 'なし' };

// ボタンに対する位置の表示名
const ALIGNS = { 'start-corner': '始まりの角', 'start-edge': '始まりの端', center: '中央', 'end-edge': '終わりの端', 'end-corner': '終わりの角' };

// 行の間隔で高さが変わる、メニューの自由な中身
function DensityContent({ density, setDensity }) {
  const menu = usePiyoMenu();
  const gaps = { tight: 4, normal: 10, wide: 24 };
  return (
    <div className="menu-free" style={{ gap: gaps[density] }}>
      <span className="bold">行の間隔</span>
      <Choice items={{ tight: '詰める', normal: 'ふつう', wide: '広く' }} value={density} onChange={setDensity} />
      <div><PiyoButton onClick={menu.close}>閉じる</PiyoButton></div>
    </div>
  );
}

// メニューのページ
export function MenuPage() {
  const [last, setLast] = useState('まだ選んでいない');
  const [transition, setTransition] = useState('genie');
  const [align, setAlign] = useState('end-corner');
  const [density, setDensity] = useState('normal');
  // 項目を選んだとき
  const pick = (text) => () => setLast(text);
  return (
    <>
      <PageHead group="部品" title="メニュー" lead="ボタンから伸びるように開くメニュー。中身は項目でも、自由な部品でもよい。開いている間にほかのボタンへ移ると、滑って切り替わる。" />

      <Demo
        title="項目を並べる"
        note="項目を押すと閉じる。項目を長押ししたまま動かすと、離した所の項目を選べる。"
        code={{
          react: `
<PiyoMenu icon={<MoreIcon />} label="その他">
  <PiyoMenuItem icon={<StarIcon />} onSelect={rename}>名前を変える</PiyoMenuItem>
  <PiyoMenuItem detail="Ctrl+D" onSelect={duplicate}>複製</PiyoMenuItem>
  <PiyoMenuDivider />
  <PiyoMenuItem icon={<TrashIcon />} tone="danger" onSelect={remove}>削除</PiyoMenuItem>
</PiyoMenu>`,
          html: `
<button class="piyo-btn piyo-icon-btn" aria-label="その他">…</button>
<div class="piyo-menu">
  <button class="piyo-menu-item">名前を変える</button>
  <button class="piyo-menu-item">複製<span class="piyo-menu-detail">Ctrl+D</span></button>
  <hr class="piyo-menu-divider">
  <button class="piyo-menu-item piyo-danger">削除</button>
</div>`,
          js: `
import { PiyoMenu } from 'piyoron-ui';

new PiyoMenu(button, menuElement, { transition: 'genie', align: 'end-corner' });`,
        }}
      >
        <div className="row">
          <PiyoMenu icon={<Icon name="more" />} label="その他" transition="genie">
            <PiyoMenuItem icon={<Icon name="star" />} onSelect={pick('名前を変える')}>名前を変える</PiyoMenuItem>
            <PiyoMenuItem icon={<Icon name="copy" />} detail="Ctrl+D" onSelect={pick('複製')}>複製</PiyoMenuItem>
            <PiyoMenuDivider />
            <PiyoMenuItem icon={<Icon name="trash" />} tone="danger" onSelect={pick('削除')}>削除</PiyoMenuItem>
          </PiyoMenu>
          <Caption>選んだもの: {last}</Caption>
        </div>
      </Demo>

      <Demo
        title="組にして、開き方と位置を選ぶ"
        note="PiyoMenuGroup に入れたメニューは、開いている間にほかのボタンへマウスを乗せる(スマホでは押す)と滑って切り替わる。下で開き方と位置を変えて試せる。"
        code={{
          react: `
<PiyoMenuGroup transition="${transition}" align="${align}">
  <PiyoMenu icon={<CopyIcon />} label="コピー">
    <PiyoMenuItem detail="本文と日付">テキスト</PiyoMenuItem>
    <PiyoMenuItem detail="共有用">リンク</PiyoMenuItem>
  </PiyoMenu>
  <PiyoMenu icon={<DownloadIcon />} label="ダウンロード">…</PiyoMenu>
  <PiyoMenu icon={<GearIcon />} label="表示" minWidth={220}>
    <DensityContent />  {/* 自由な中身。usePiyoMenu().close() で閉じる */}
  </PiyoMenu>
</PiyoMenuGroup>`,
          js: `
import { PiyoMenu, PiyoMenuGroup } from 'piyoron-ui';

const group = new PiyoMenuGroup({ transition: '${transition}', align: '${align}' });
new PiyoMenu(copyButton, copyMenu, { group });
new PiyoMenu(downloadButton, downloadMenu, { group });`,
        }}
        controls={(
          <>
            <Caption>開き方</Caption>
            <Choice items={TRANSITIONS} value={transition} onChange={setTransition} />
            <Caption>ボタンに対する位置</Caption>
            <Choice items={ALIGNS} value={align} onChange={setAlign} />
          </>
        )}
      >
        <PiyoMenuGroup transition={transition} align={align}>
          <div className="row full end">
            <PiyoMenu icon={<Icon name="copy" />} label="コピー">
              <PiyoMenuItem detail="本文と日付" onSelect={pick('テキストをコピー')}>テキスト</PiyoMenuItem>
              <PiyoMenuItem detail="名前なし" onSelect={pick('名前なしでコピー')}>テキスト</PiyoMenuItem>
              <PiyoMenuItem detail="共有用" onSelect={pick('リンクをコピー')}>リンク</PiyoMenuItem>
            </PiyoMenu>
            <PiyoMenu icon={<Icon name="download" />} label="ダウンロード">
              <PiyoMenuItem detail="印刷と同じ紙面" onSelect={pick('PDF')}>PDF</PiyoMenuItem>
              <PiyoMenuItem detail="元のデータ" onSelect={pick('JSON')}>JSON</PiyoMenuItem>
            </PiyoMenu>
            <PiyoMenu icon={<Icon name="gear" />} label="表示" minWidth={220}>
              <DensityContent density={density} setDensity={setDensity} />
            </PiyoMenu>
          </div>
        </PiyoMenuGroup>
        <Caption>選んだもの: {last}</Caption>
      </Demo>

      <Demo
        title="横に出す"
        note="side で開く側を変えられる(bottom、top、right、left)。"
        code={{
          react: `
<PiyoMenuGroup side="right">
  <PiyoMenu icon={<HomeIcon />} label="ホーム">…</PiyoMenu>
  <PiyoMenu icon={<SearchIcon />} label="検索">…</PiyoMenu>
</PiyoMenuGroup>`,
        }}
      >
        <PiyoMenuGroup transition="fade" side="right" align="start-edge">
          <div className="column">
            <PiyoMenu icon={<Icon name="home" />} label="ホーム">
              <PiyoMenuItem onSelect={pick('最近の項目')}>最近の項目</PiyoMenuItem>
              <PiyoMenuItem icon={<Icon name="star" />} onSelect={pick('お気に入り')}>お気に入り</PiyoMenuItem>
            </PiyoMenu>
            <PiyoMenu icon={<Icon name="search" />} label="検索">
              <PiyoMenuItem onSelect={pick('すべてを検索')}>すべて</PiyoMenuItem>
              <PiyoMenuItem onSelect={pick('画像を検索')}>画像だけ</PiyoMenuItem>
              <PiyoMenuItem onSelect={pick('文書を検索')}>文書だけ</PiyoMenuItem>
            </PiyoMenu>
          </div>
        </PiyoMenuGroup>
      </Demo>

      <Props
        title="PiyoMenu"
        rows={[
          ['trigger', 'ReactNode', '', '開くボタン。省くと icon と label から円のボタンを作る'],
          ['icon / label', 'ReactNode / string', '', '円のボタンのアイコンと読み上げ名'],
          ['transition', "'fade' | 'scale' | 'genie' | 'none'", "'fade'", '開閉の動き'],
          ['side', "'bottom' | 'top' | 'right' | 'left'", "'bottom'", '開く側'],
          ['align', "'start-corner' | 'start-edge' | 'center' | 'end-edge' | 'end-corner' | -1〜1", "'end-corner'", 'ボタンに対する位置'],
          ['minWidth', 'number(px)', '', '中身の最小の幅'],
          ['fillOpacity', 'number(0〜1)', 'テーマの値', '面の塗りの濃さ'],
          ['backdropBlur', 'number(px)', '8', '面の後ろのぼかしの強さ。0 でぼかさない'],
          ['onOpenChange', '(open) => void', '', '開いた・閉じたとき'],
        ]}
      />
      <Props
        title="PiyoMenuItem"
        rows={[
          ['onSelect', '() => void', '', '押したとき(押すと閉じる)'],
          ['keepOpen', 'boolean', 'false', '押しても閉じない'],
          ['tone', "'danger'", '', '取り消せない操作の色'],
          ['icon', 'ReactNode', '', '前に置くアイコン'],
          ['detail', 'ReactNode', '', '右に寄せる補足'],
        ]}
      />
      <Props
        title="PiyoMenuGroup"
        rows={[
          ['transition / side / align', 'PiyoMenu と同じ', '', '中のメニューの既定'],
        ]}
      />
      <p className="text">外を押す、Esc、Tab で閉じる。矢印キー、Home、End で項目を移る。中身から閉じるときは <code>usePiyoMenu().close()</code>。</p>
    </>
  );
}

// ---------- ひょうたん ----------

// ひょうたんの項目
const RAIL = [
  { value: 'home', label: 'ホーム', icon: <Icon name="home" /> },
  { value: 'search', label: '検索', icon: <Icon name="search" /> },
  { value: 'gear', label: '設定', icon: <Icon name="gear" /> },
];

// ひょうたんの項目の書き方(見本のコードで共通)
const RAIL_CODE = `const items = [
  { value: 'home', label: 'ホーム', icon: <HomeIcon /> },
  { value: 'search', label: '検索', icon: <SearchIcon /> },
  { value: 'gear', label: '設定', icon: <GearIcon /> },
];`;

// ひょうたんのページ
export function GourdPage() {
  const [value, setValue] = useState('home');
  const [frost, setFrost] = useState('home');
  return (
    <>
      <PageHead group="エフェクト" title="ひょうたん" lead="丸いボタンを並べたタブ。選ぶと、印がひょうたんのように伸びて次のボタンへ移る。" />

      <Demo
        title="縦と横"
        note="bouncy を付けると、移るときに弾む。下の4つは同じ値でつないである。"
        code={{
          react: `
${RAIL_CODE}

<PiyoGourdTabs items={items} value={tab} onValueChange={setTab} />
<PiyoGourdTabs items={items} value={tab} onValueChange={setTab} bouncy />
<PiyoGourdTabs items={items} value={tab} onValueChange={setTab} orientation="horizontal" />`,
          html: `
<div class="piyo-gourd" data-orientation="horizontal">
  <button class="piyo-gourd-button" aria-label="ホーム">…</button>
  <button class="piyo-gourd-button" aria-label="検索">…</button>
  <button class="piyo-gourd-button" aria-label="設定">…</button>
</div>`,
          js: `
import { GourdTabRail } from 'piyoron-ui';

new GourdTabRail(railElement, { selected: 0, bouncy: true, onSelect: (i) => {} });`,
        }}
      >
        <div className="row wrap" style={{ gap: 24, alignItems: 'flex-start' }}>
          <PiyoGourdTabs items={RAIL} value={value} onValueChange={setValue} />
          <PiyoGourdTabs items={RAIL} value={value} onValueChange={setValue} bouncy />
          <div className="column" style={{ gap: 16 }}>
            <PiyoGourdTabs items={RAIL} value={value} onValueChange={setValue} orientation="horizontal" />
            <PiyoGourdTabs items={RAIL} value={value} onValueChange={setValue} orientation="horizontal" bouncy />
          </div>
        </div>
      </Demo>

      <Demo
        title="すりガラスで浮かべる"
        note="ガラスのスタイルでは、後ろがぼけて透ける。一覧を動かしてみて。透け具合とぼかしの強さは「すりガラス」のページで変えられる。"
        stage
        className="frost-stage"
        code={{
          react: `
<div style={{ position: 'relative' }}>
  <List />
  <PiyoGourdTabs items={items} orientation="horizontal" className="floating" />
</div>`,
        }}
      >
        <div className="frost-list">
          {Array.from({ length: 12 }, (_, i) => (
            <PiyoCard key={i} tone={i % 3 === 1 ? 'primary' : 'default'}>項目 {i + 1}</PiyoCard>
          ))}
        </div>
        <div className="frost-rail">
          <PiyoGourdTabs items={RAIL} value={frost} onValueChange={setFrost} orientation="horizontal" />
        </div>
      </Demo>

      <Props
        title="PiyoGourdTabs"
        rows={[
          ['items', '{ value, label, icon }[]', '', '項目の並び。label は読み上げ名'],
          ['value', 'string', '', '選んでいる項目(外で持つとき)'],
          ['defaultValue', 'string', '先頭の項目', '最初の項目(中で持つとき)'],
          ['onValueChange', '(value) => void', '', '選んだ項目が変わったとき'],
          ['orientation', "'vertical' | 'horizontal'", "'vertical'", '並べる向き'],
          ['bouncy', 'boolean', 'false', '移るときに弾む'],
        ]}
      />
      <p className="text">矢印キー、Home、End で項目を移れる。長押ししたまま指を動かしても選べる。</p>
    </>
  );
}

// ---------- ひょうたんとパネル ----------

// ひょうたんを置く側
const SIDES = { left: '左', right: '右', top: '上', bottom: '下' };

// 寄せ方
const PANEL_ALIGNS = { start: '始まり', center: '真ん中', end: '終わり' };

// 寄せ方の名前から数(-1〜1)を引く表
const ALIGN_VALUES = { start: -1, center: 0, end: 1 };

// パネルの中身(選んだタブごと)
function PanelContent({ value }) {
  const [kind, setKind] = useState('all');
  const item = RAIL.find((r) => r.value === value);
  return (
    <div className="panel-content">
      <h3 className="panel-title">{item.label}</h3>
      {value === 'home' && (
        <>
          <Caption>最近の項目</Caption>
          {['項目 A', '項目 B', '項目 C'].map((t) => <span key={t}>{t}</span>)}
          <div><PiyoButton icon={<Icon name="plus" />}>追加</PiyoButton></div>
        </>
      )}
      {value === 'search' && (
        <>
          <Caption>絞り込み</Caption>
          <Choice items={{ all: 'すべて', image: '画像' }} value={kind} onChange={setKind} />
          <div><PiyoButton tone="primary">検索</PiyoButton></div>
        </>
      )}
      {value === 'gear' && (
        <>
          <Caption>表示の設定</Caption>
          <span>文字の大きさ、通知、色</span>
        </>
      )}
    </div>
  );
}

// ひょうたんとパネルのページ
export function GourdPanelPage() {
  const [side, setSide] = useState('left');
  const [align, setAlign] = useState('center');
  const [page, setPage] = useState('home');
  const [open, setOpen] = useState(true);
  return (
    <>
      <PageHead group="エフェクト" title="ひょうたんとパネル" lead="ひょうたんのタブから、なめらかにつながったパネルが伸びる。表示中のボタンをもう一度押すと、パネルが吸い込まれるように閉じる。" />

      <Demo
        title="置く側と寄せ方"
        stage
        controls={(
          <>
            <Caption>置く側</Caption>
            <Choice items={SIDES} value={side} onChange={setSide} />
            <Caption>寄せ方</Caption>
            <Choice items={PANEL_ALIGNS} value={align} onChange={setAlign} />
          </>
        )}
        className="panel-stage"
        code={{
          react: `
<PiyoGourdPanel
  items={items}
  value={page}
  onValueChange={setPage}
  side="${side}"
  align={${ALIGN_VALUES[align]}}
  style={{ position: 'absolute', inset: 14 }}
>
  <Content page={page} />
</PiyoGourdPanel>`,
          js: `
import { GourdRailPanel } from 'piyoron-ui';

new GourdRailPanel(panelElement, {
  side: '${side}',
  align: ${ALIGN_VALUES[align]},
  onSelect: (i) => {},
  onOpenChange: (open) => {},
});`,
        }}
      >
        <PiyoGourdPanel
          items={RAIL}
          value={page}
          onValueChange={setPage}
          open={open}
          onOpenChange={setOpen}
          side={side}
          align={ALIGN_VALUES[align]}
          className="panel-demo"
        >
          <PanelContent value={page} />
        </PiyoGourdPanel>
      </Demo>

      <Props
        title="PiyoGourdPanel"
        rows={[
          ['items', '{ value, label, icon }[]', '', '項目の並び'],
          ['value / defaultValue / onValueChange', 'string', '', '選んでいる項目'],
          ['open / defaultOpen / onOpenChange', 'boolean', 'true', 'パネルを開いているか'],
          ['side', "'left' | 'right' | 'top' | 'bottom'", "'left'", 'ひょうたんを置く側'],
          ['align', '-1〜1', '-1', '辺のどこに寄せるか(-1 が始まり、1 が終わり)'],
          ['bouncy', 'boolean', 'false', '移るときに弾む'],
          ['children', 'ReactNode', '', 'パネルの中身'],
        ]}
      />
      <p className="text">大きさは style か className で決める。</p>
    </>
  );
}

// ---------- ジニー ----------

// ジニーのページ
export function GeniePage() {
  const [visible, setVisible] = useState(true);
  const anchor = useRef(null);
  return (
    <>
      <PageHead group="エフェクト" title="ジニー" lead="面が、ゆがみながらボタンに吸い込まれて消え、また出てくる。メニューやパネルの開き方にも使っている。" />

      <Demo
        title="ボタンに吸い込む"
        code={{
          react: `
const [open, setOpen] = useState(true);
const anchor = useRef(null);

<PiyoButton ref={anchor} icon={<SparkleIcon />} aria-label="しまう" onClick={() => setOpen(!open)} />
<PiyoGenie open={open} anchor={anchor} radius={20} style={{ width: 240, height: 150 }}>
  お知らせ
</PiyoGenie>`,
          js: `
import { PiyoGenie } from 'piyoron-ui';

const genie = new PiyoGenie(cardElement, button, { radius: 20 });
genie.setOpen(false);  // ボタンに吸い込まれる
genie.setOpen(true);   // 出てくる`,
        }}
      >
        <div className="row" style={{ gap: 16, alignItems: 'flex-start' }}>
          <PiyoButton
            ref={anchor}
            icon={<Icon name="sparkle" />}
            aria-label={visible ? 'カードをしまう' : 'カードを出す'}
            tone={visible ? 'default' : 'primary'}
            onClick={() => setVisible(!visible)}
          />
          <PiyoGenie open={visible} anchor={anchor} radius={20} className="genie-card">
            <div className="genie-body">
              <span className="bold">お知らせ</span>
              <Caption>左のボタンを押すと、このカードがボタンに吸い込まれる</Caption>
            </div>
          </PiyoGenie>
        </div>
      </Demo>

      <Props
        title="PiyoGenie"
        rows={[
          ['open', 'boolean', 'true', 'false で吸い込まれ、true で出てくる'],
          ['anchor', 'ref | Element', '', '吸い込まれる先'],
          ['surface', 'boolean', 'true', '面(カード)を形に沿わせて描く'],
          ['radius', 'number(px)', '', '角の丸み'],
        ]}
      />
    </>
  );
}

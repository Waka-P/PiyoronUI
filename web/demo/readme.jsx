// README に載せる画像の場面(?scene=styles、colors、frost、effects)

import { useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  PiyoButton, PiyoCard, PiyoChipGroup, PiyoChipItem, PiyoGourdPanel, PiyoGourdTabs, PiyoMenu, PiyoMenuDivider,
  PiyoMenuItem, PiyoSwitch, PiyoTabs, PiyoTextField, PiyoTheme, piyoGlassStyle, piyoPresets,
} from '../src/react/index.js';
import { ICONS, drawBackdrop } from './draw.js';

// 線のアイコン
function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

const RAIL = [
  { value: 'home', label: 'ホーム', icon: <Icon name="home" /> },
  { value: 'search', label: '検索', icon: <Icon name="search" /> },
  { value: 'gear', label: '設定', icon: <Icon name="gear" /> },
];

// 見出しつきの、テーマ1つ分の枠
function Pane({ title, children, ...theme }) {
  return (
    <PiyoTheme className="shot-pane" {...theme}>
      <h2 className="shot-title">{title}</h2>
      {children}
    </PiyoTheme>
  );
}

// 複数選べる、選ぶボタンの並び
function Chips({ items, selected }) {
  return (
    <PiyoChipGroup type="multiple" defaultValue={selected}>
      {items.map((item) => <PiyoChipItem key={item} value={item}>{item}</PiyoChipItem>)}
    </PiyoChipGroup>
  );
}

// 基本の部品の見本
function Basics() {
  return (
    <>
      <div className="row" style={{ gap: 12 }}>
        <PiyoButton icon={<Icon name="plus" />} aria-label="追加" />
        <PiyoButton icon={<Icon name="check" />} aria-label="決定" tone="primary" />
        <PiyoButton icon={<Icon name="trash" />} aria-label="削除" tone="danger" />
        <PiyoSwitch defaultChecked aria-label="オンのトグル" />
        <PiyoSwitch aria-label="オフのトグル" />
      </div>
      <div className="row" style={{ gap: 12 }}>
        <PiyoButton icon={<Icon name="star" />}>お気に入り</PiyoButton>
        <PiyoButton tone="primary">確定</PiyoButton>
        <PiyoButton tone="danger">削除</PiyoButton>
      </div>
      <Chips items={['文書', '画像', '動画']} selected={['画像']} />
      <PiyoTabs items={['すべて', '未読', '既読']} defaultValue="すべて" style={{ width: '100%' }} />
      <PiyoTextField placeholder="入力欄" aria-label="入力欄" style={{ width: '100%' }} />
      <PiyoCard><span className="bold">お知らせ</span><p className="caption">中身を縦に並べるカード</p></PiyoCard>
    </>
  );
}

// スタイルの見比べ
function StylesScene() {
  return (
    <div className="shot shot-2">
      <Pane title="Plain" style="plain"><Basics /></Pane>
      <Pane title="Glass" style="glass"><Basics /></Pane>
    </div>
  );
}

// プリセットとシード色の見比べ
function ColorsScene() {
  const themes = [...piyoPresets.map((preset) => ({ title: preset[0].toUpperCase() + preset.slice(1), preset })), { title: 'seed: #5B6EE1', seed: '#5B6EE1' }];
  return (
    <div className="shot shot-4">
      {themes.map((theme) => (
        <Pane key={theme.title} style="glass" {...theme}>
          <div className="row" style={{ gap: 8 }}>
            <PiyoButton icon={<Icon name="star" />} aria-label="お気に入り" />
            <PiyoButton tone="primary">確定</PiyoButton>
          </div>
          <Chips items={['文書', '画像']} selected={['画像']} />
          <PiyoTabs items={['すべて', '未読']} defaultValue="すべて" style={{ width: '100%' }} />
        </Pane>
      ))}
    </div>
  );
}

// すりガラスの塗りの濃さの見比べ(後ろに色のあるカードを敷く)
function FrostScene() {
  const panes = [{ title: '標準(fillOpacity 1)', fillOpacity: 1 }, { title: '薄く(fillOpacity 0.5)', fillOpacity: 0.5 }];
  return (
    <div className="shot shot-2">
      {panes.map(({ title, fillOpacity }) => (
        <Pane key={title} title={title} style="glass">
          <div className="shot-frost">
            <div className="shot-frost-back" aria-hidden="true">
              {['ocean', 'rose', 'violet', 'mint', 'amber'].map((preset) => <PiyoCard key={preset} tone="primary" data-piyoron-palette={preset} />)}
            </div>
            <div className="shot-frost-front" style={piyoGlassStyle({ fillOpacity })}>
              <PiyoTabs items={['すべて', '未読', '既読']} defaultValue="すべて" style={{ width: '100%' }} />
              <div className="row" style={{ gap: 12 }}>
                <PiyoButton>ボタン</PiyoButton>
                <PiyoChipGroup type="single" defaultValue="on"><PiyoChipItem value="on">選ぶ</PiyoChipItem></PiyoChipGroup>
                <PiyoSwitch defaultChecked aria-label="トグル" />
              </div>
              <PiyoCard><span className="bold">お知らせ</span><p className="caption">後ろがぼけて透けるカード</p></PiyoCard>
            </div>
          </div>
        </Pane>
      ))}
    </div>
  );
}

// ひょうたんとメニューの見本
function EffectsScene() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    drawBackdrop(ref.current.querySelector('canvas'));
    // メニューを開き、フォーカスの枠は写さない
    const timers = [
      setTimeout(() => ref.current.querySelector('[aria-label="その他"]').click(), 300),
      setTimeout(() => document.activeElement?.blur(), 1200),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <div className="shot shot-2" ref={ref}>
      <Pane title="ひょうたん型のタブとパネル" style="glass">
        <div className="rail-stage">
          <canvas />
          <PiyoGourdPanel items={RAIL} align={0}>
            <div className="panel-content">
              <h3 className="panel-title">ホーム</h3>
              <span>項目 A</span>
              <span>項目 B</span>
              <div><PiyoButton icon={<Icon name="plus" />}>追加</PiyoButton></div>
            </div>
          </PiyoGourdPanel>
        </div>
      </Pane>
      <Pane title="メニューと横向きのタブ" style="glass">
        <PiyoGourdTabs items={RAIL} defaultValue="search" orientation="horizontal" />
        <PiyoMenu icon={<Icon name="more" />} label="その他" align="start-corner" minWidth={220}>
          <PiyoMenuItem icon={<Icon name="star" />}>名前を変える</PiyoMenuItem>
          <PiyoMenuItem icon={<Icon name="copy" />} detail="Ctrl+D">複製</PiyoMenuItem>
          <PiyoMenuDivider />
          <PiyoMenuItem icon={<Icon name="trash" />} tone="danger">削除</PiyoMenuItem>
        </PiyoMenu>
      </Pane>
    </div>
  );
}

const SCENES = { styles: StylesScene, colors: ColorsScene, frost: FrostScene, effects: EffectsScene };
const Scene = SCENES[new URLSearchParams(location.search).get('scene')] ?? StylesScene;
createRoot(document.getElementById('root')).render(<Scene />);

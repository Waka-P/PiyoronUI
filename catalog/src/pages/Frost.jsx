// すりガラスのページ(塗りの濃さと、後ろのぼかしの強さ)

import { useState } from 'react';
import { PiyoButton, PiyoCard, PiyoChip, PiyoChipGroup, PiyoChipItem, PiyoGourdTabs, PiyoSwitch, PiyoTabs, PiyoTextField, piyoGlassStyle } from 'piyoron-ui/react';
import { Caption, Demo, PageHead, Props } from '../parts/Demo.jsx';
import { Icon } from '../parts/Icon.jsx';
import { useSettings } from '../settings.js';

// 選べるぼかしの強さ(px)
const BLURS = [0, 4, 12, 24];

// 選べる塗りの濃さ
const OPACITIES = [1, 0.8, 0.5, 0.2];

// ひょうたんの項目
const RAIL = [
  { value: 'home', label: 'ホーム', icon: <Icon name="home" /> },
  { value: 'search', label: '検索', icon: <Icon name="search" /> },
  { value: 'settings', label: '設定', icon: <Icon name="gear" /> },
];

// すりガラスのページ
export function FrostPage() {
  const [settings, update] = useSettings();
  const [on, setOn] = useState(true);
  return (
    <>
      <PageHead group="はじめに" title="すりガラス" lead="ガラスのスタイルでは、部品の後ろにあるものがぼけて透ける。透け具合(塗りの濃さ)とぼかしの強さは、全体でも、部品1つずつでも変えられる。" />
      {settings.style !== 'glass' && (
        <div className="row wrap">
          <Caption>今は普通のスタイルなので、ぼかしは出ない。</Caption>
          <PiyoButton onClick={() => update({ style: 'glass' })}>ガラスにする</PiyoButton>
        </div>
      )}

      <Demo
        title="透け具合とぼかしの強さ"
        note="塗りの濃さは 1 が標準で、下げるほど後ろが透ける。ぼかしは 0 でなくなる。選ぶと、このカタログ全体に効く。後ろの一覧は動かせる。"
        stage
        className="frost-stage frost-tall"
        controls={(
          <>
          <Caption>塗りの濃さ</Caption>
          <PiyoChipGroup type="single" value={String(settings.fillOpacity)} onValueChange={(v) => update({ fillOpacity: Number(v) })}>
            {OPACITIES.map((o) => <PiyoChipItem key={o} value={String(o)}>{o === 1 ? '1(既定)' : o}</PiyoChipItem>)}
          </PiyoChipGroup>
          <Caption>ぼかしの強さ</Caption>
          <PiyoChipGroup type="single" value={String(settings.backdropBlur)} onValueChange={(v) => update({ backdropBlur: Number(v) })}>
            {BLURS.map((b) => <PiyoChipItem key={b} value={String(b)}>{b === 12 ? '12(既定)' : b}</PiyoChipItem>)}
          </PiyoChipGroup>
          </>
        )}
        code={{
          react: `
{/* 全体 */}
<PiyoTheme style="glass" fillOpacity={0.8} backdropBlur={20}>…</PiyoTheme>

{/* 一部だけ(中の部品すべて) */}
<div style={piyoGlassStyle({ fillOpacity: 0.5 })}>…</div>`,
          html: `
<!-- 全体 -->
<html data-piyoron-style="glass" style="--piyo-glass-fill-opacity: 0.8; --piyo-glass-backdrop-blur: 20px">

<!-- 一部だけ -->
<div style="--piyo-glass-fill-opacity: 0.5">…</div>`,
          js: `
import { setPiyoGlass } from 'piyoron-ui';

setPiyoGlass(element, { fillOpacity: 0.5, backdropBlur: 20 });`,
        }}
      >
        <div className="frost-list">
          {Array.from({ length: 12 }, (_, i) => (
            <PiyoCard key={i} tone={i % 3 === 1 ? 'primary' : 'default'}>項目 {i + 1}</PiyoCard>
          ))}
        </div>
        <div className="frost-parts">
          <PiyoTabs items={['すべて', '未読', '既読']} />
          <div className="row wrap">
            <PiyoButton>ボタン</PiyoButton>
            <PiyoChip selected={on} onSelectedChange={setOn}>選ぶ</PiyoChip>
            <PiyoSwitch checked={on} onCheckedChange={setOn} aria-label="切り替え" />
          </div>
          <PiyoTextField placeholder="入力欄" aria-label="入力欄" />
          <PiyoCard>カード</PiyoCard>
        </div>
        <div className="frost-rail">
          <PiyoGourdTabs items={RAIL} orientation="horizontal" />
        </div>
      </Demo>

      <Demo
        title="部品1つずつ変える"
        note="部品の style に渡すと、その部品(と中の部品)だけが変わる。"
        stage
        className="frost-stage"
        code={{
          react: `
<PiyoCard>標準</PiyoCard>
<PiyoCard style={piyoGlassStyle({ fillOpacity: 0.6 })}>薄く</PiyoCard>
<PiyoCard style={piyoGlassStyle({ fillOpacity: 0.3, backdropBlur: 24 })}>もっと薄く、強くぼかす</PiyoCard>

{/* メニューは指定で変える */}
<PiyoMenu icon={<MoreIcon />} label="その他" fillOpacity={0.6} backdropBlur={16}>…</PiyoMenu>`,
          html: `
<div class="piyo-card" style="--piyo-glass-fill-opacity: 0.6">薄く</div>`,
        }}
      >
        <div className="frost-list" aria-hidden="true" style={piyoGlassStyle({ fillOpacity: 1 })}>
          {Array.from({ length: 8 }, (_, i) => (
            <PiyoCard key={i} tone="primary">項目 {i + 1}</PiyoCard>
          ))}
        </div>
        <div className="frost-parts">
          <PiyoCard style={piyoGlassStyle({ fillOpacity: 1, backdropBlur: 12 })}>標準</PiyoCard>
          <PiyoCard style={piyoGlassStyle({ fillOpacity: 0.6, backdropBlur: 12 })}>薄く(0.6)</PiyoCard>
          <PiyoCard style={piyoGlassStyle({ fillOpacity: 0.3, backdropBlur: 24 })}>もっと薄く、強くぼかす(0.3 と 24)</PiyoCard>
        </div>
      </Demo>

      <Props
        title="CSS 変数"
        rows={[
          ['--piyo-glass-fill-opacity', '0〜1', '1', 'ガラスの部品の塗りの濃さ(元の塗りに掛ける)'],
          ['--piyo-glass-backdrop-blur', '長さ', '12px', 'ガラスの部品の後ろのぼかし'],
          ['--piyo-menu-blur', '長さ', '8px', 'メニューの後ろのぼかし(別に決まる)'],
        ]}
      />
      <p className="text">モーダルと、タブやトグルのつまみは変わらない。塗りを薄くすると、後ろの色によっては文字が読みにくくなる。特に白い文字の塗りボタンや塗りカードは、0.8 くらいまでにするとよい。</p>
    </>
  );
}

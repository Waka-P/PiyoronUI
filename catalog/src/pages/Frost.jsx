// すりガラスのページ(後ろのぼかしと、その強さ)

import { useState } from 'react';
import { PiyoButton, PiyoCard, PiyoChip, PiyoChipGroup, PiyoChipItem, PiyoGourdTabs, PiyoSwitch, PiyoTabs, PiyoTextField } from 'piyoron-ui/react';
import { Caption, Demo, PageHead, Props } from '../parts/Demo.jsx';
import { Icon } from '../parts/Icon.jsx';
import { useSettings } from '../settings.js';

// 選べるぼかしの強さ(px)
const BLURS = [0, 4, 12, 24];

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
      <PageHead group="はじめに" title="すりガラス" lead="ガラスのスタイルでは、部品の後ろにあるものがぼけて透ける。ぼかしの強さは自由に変えられる。" />
      {settings.style !== 'glass' && (
        <div className="row wrap">
          <Caption>今は普通のスタイルなので、ぼかしは出ない。</Caption>
          <PiyoButton onClick={() => update({ style: 'glass' })}>ガラスにする</PiyoButton>
        </div>
      )}

      <Demo
        title="ぼかしの強さ"
        note="0 でぼかさない。選ぶと、このカタログ全体に効く。後ろの一覧は動かせる。"
        stage
        className="frost-stage frost-tall"
        controls={(
          <PiyoChipGroup type="single" value={String(settings.backdropBlur)} onValueChange={(v) => update({ backdropBlur: Number(v) })}>
            {BLURS.map((b) => <PiyoChipItem key={b} value={String(b)}>{b === 12 ? '12(既定)' : b}</PiyoChipItem>)}
          </PiyoChipGroup>
        )}
        code={{
          react: `
{/* 全体 */}
<PiyoTheme style="glass" backdropBlur={20}>…</PiyoTheme>

{/* 一部だけ */}
<div style={{ '--piyo-glass-backdrop-blur': '4px' }}>…</div>`,
          html: `
<!-- 全体 -->
<html data-piyoron-style="glass" style="--piyo-glass-backdrop-blur: 20px">

<!-- 一部だけ -->
<div style="--piyo-glass-backdrop-blur: 4px">…</div>`,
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

      <Props
        title="CSS 変数"
        rows={[
          ['--piyo-glass-backdrop-blur', '長さ', '12px', 'ガラスの部品の後ろのぼかし'],
          ['--piyo-menu-blur', '長さ', '8px', 'メニューの後ろのぼかし(別に決まる)'],
        ]}
      />
      <p className="text">塗りボタン、モーダル、タブやトグルのつまみは、後ろがほとんど透けないか、ぼかした土台の上にあるので、見た目は変わらない。</p>
    </>
  );
}

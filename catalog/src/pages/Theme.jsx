// テーマと色(PiyoTheme、プリセット、シード色、スタイル、動きを減らす)

import { PiyoButton, PiyoCard, PiyoChip, PiyoChipGroup, PiyoChipItem, PiyoTheme, seedFromHue } from 'piyoron-ui/react';
import { Caption, Demo, Heading, PageHead, Props } from '../parts/Demo.jsx';
import { Icon } from '../parts/Icon.jsx';
import { PRESETS, useSettings } from '../settings.js';

// 色見本に並べる色の役割
const ROLES = ['primary', 'primary-strong', 'content-selected', 'content-muted', 'background', 'danger'];

// 色見本の並び(テーマの要素の中に置くと、その色になる)
function Swatches() {
  return (
    <div className="swatches">
      {ROLES.map((r) => <span key={r} className="swatch" style={{ background: `var(--piyo-color-${r})` }} title={r} />)}
    </div>
  );
}

// テーマと色のページ
export function ThemePage() {
  const [settings, update] = useSettings();
  return (
    <>
      <PageHead group="はじめに" title="テーマと色" lead="PiyoTheme で囲んだ中の部品に、スタイル(普通かガラス)と色がまとめて効く。色はプリセットか、シード色1色から全部作る。" />

      <Heading>プリセット</Heading>
      <p className="text">手で整えた7つの配色。押すと、このカタログ全体の色が変わる。</p>
      <div className="preset-grid">
        {PRESETS.map((p) => (
          <PiyoTheme key={p.value} preset={p.value} style={settings.style}>
            <PiyoCard
              className="preset-card"
              onClick={() => update({ palette: p.value })}
              aria-pressed={settings.palette === p.value}
            >
              <span className="preset-name">{p.label}{settings.palette === p.value && <Icon name="check" />}</span>
              <Swatches />
            </PiyoCard>
          </PiyoTheme>
        ))}
      </div>

      <Demo
        title="シード色から作る"
        note="好きな色を1色渡すと、文字、面、枠、影の色を全部そこから作る。帯を動かすと、カタログ全体がその色になる。"
        code={{
          react: `
<PiyoTheme seed="#D6457C">
  <PiyoButton tone="primary">確定</PiyoButton>
</PiyoTheme>`,
          js: `
import { setPiyoSeed, setPiyoPreset } from 'piyoron-ui';

setPiyoSeed('#D6457C');  // シード色から全部の色を作る
setPiyoPreset('mint');   // プリセットに戻す

// 一部の要素だけに当てるときは element を渡す
setPiyoSeed('#D6457C', { element: document.querySelector('#side') });`,
        }}
      >
        <input
          type="range"
          className="hue-range"
          min="0"
          max="359"
          value={Math.round(settings.hue)}
          aria-label="シード色の色相"
          onChange={(e) => update({ palette: 'custom', hue: Number(e.target.value) })}
        />
        <div className="row">
          <span className="seed-chip" style={{ background: seedFromHue(settings.hue) }} />
          <Caption>{settings.palette === 'custom' ? `seed ${seedFromHue(settings.hue).toUpperCase()}` : '帯を動かすとカスタムの色になる'}</Caption>
        </div>
      </Demo>

      <Demo
        title="スタイル"
        note="普通(plain)は落ち着いた平らな面、ガラス(glass)は斜めのグラデーションと薄い枠、線状の影のある面。同じ部品のまま切り替わる。"
        controls={(
          <PiyoChipGroup type="single" value={settings.style} onValueChange={(style) => update({ style })}>
            <PiyoChipItem value="plain">普通</PiyoChipItem>
            <PiyoChipItem value="glass">ガラス</PiyoChipItem>
          </PiyoChipGroup>
        )}
        code={{
          react: `
<PiyoTheme style="plain">…</PiyoTheme>   {/* 省くと plain */}
<PiyoTheme style="glass">…</PiyoTheme>`,
          html: `
<!-- どの要素に付けてもよく、中の部品に効く -->
<html data-piyoron-style="glass">`,
        }}
      >
        <PiyoCard style={{ width: '100%' }}><span className="bold">お知らせ</span><Caption>明日の予定が1件あります</Caption></PiyoCard>
        <div className="row wrap">
          <PiyoButton icon={<Icon name="star" />}>お気に入り</PiyoButton>
          <PiyoButton tone="primary">確定</PiyoButton>
          <PiyoButton tone="danger">削除</PiyoButton>
        </div>
      </Demo>

      <Demo
        title="動きを減らす"
        note="reduceMotion を付けると、押したとき、色、つまみの動きを止める。端末の「動きを減らす」設定でも止まる。"
        code={{
          react: '<PiyoTheme reduceMotion>…</PiyoTheme>',
          html: '<div data-piyoron-reduce-motion="true">…</div>',
        }}
      >
        <PiyoChip selected={settings.reduceMotion} onSelectedChange={(v) => update({ reduceMotion: v })}>
          <Icon name="sparkle" />このカタログで動きを減らす
        </PiyoChip>
      </Demo>

      <Props
        title="PiyoTheme"
        rows={[
          ['style', "'plain' | 'glass'", "'plain'", 'スタイル'],
          ['preset', "'ocean' | 'mint' | 'rose' | 'violet' | 'amber' | 'gold' | 'bubble'", "'ocean'", 'プリセットの色'],
          ['seed', 'string(色コード)', '', 'シード色。渡すと preset より優先'],
          ['reduceMotion', 'boolean', 'false', '動きを止める'],
          ['fillOpacity', 'number(0〜1)', '1', 'ガラスの部品の塗りの濃さ。下げるほど後ろが透ける(「すりガラス」のページ)'],
          ['backdropBlur', 'number(px)', '12', 'ガラスの部品の後ろのぼかしの強さ。0 でぼかさない(「すりガラス」のページ)'],
          ['pressMotion', 'object', '', '中の部品すべての、押したときの動き(「押したときの動き」のページ)'],
        ]}
      />
    </>
  );
}

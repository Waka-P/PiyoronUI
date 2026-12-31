// カタログ全体(上の帯、左の目次、ページ)

import { useEffect, useMemo, useState } from 'react';
import { PiyoButton, PiyoMenu, PiyoMenuDivider, PiyoMenuItem, PiyoTabs, PiyoTheme, seedFromHue } from 'piyoron-ui/react';
import { Icon } from './parts/Icon.jsx';
import { go, useRoute } from './router.js';
import { PRESETS, SettingsContext, loadSettings, saveSettings } from './settings.js';
import { StartPage } from './pages/Start.jsx';
import { ThemePage } from './pages/Theme.jsx';
import { FrostPage } from './pages/Frost.jsx';
import { FieldPage, SwitchPage } from './pages/Forms.jsx';
import { ModalPage } from './pages/Modal.jsx';
import { ButtonPage, CardPage, ChipPage, PressPage, TabsPage } from './pages/Basic.jsx';
import { GeniePage, GourdPage, GourdPanelPage, MenuPage } from './pages/Effects.jsx';

// ページの一覧(目次の順)
const PAGES = [
  { group: 'はじめに', items: [['start', 'Piyoron UI とは', StartPage], ['theme', 'テーマと色', ThemePage], ['frost', 'すりガラス', FrostPage]] },
  { group: '部品', items: [['button', 'ボタン', ButtonPage], ['chip', '選ぶボタン', ChipPage], ['tabs', 'タブ', TabsPage], ['switch', 'トグルボタン', SwitchPage], ['field', '入力欄', FieldPage], ['card', 'カード', CardPage], ['menu', 'メニュー', MenuPage], ['modal', 'モーダル', ModalPage], ['press', '押したときの動き', PressPage]] },
  { group: 'エフェクト', items: [['gourd', 'ひょうたん', GourdPage], ['gourd-panel', 'ひょうたんとパネル', GourdPanelPage], ['genie', 'ジニー', GeniePage]] },
];

// 名前からページを引く表
const BY_ID = Object.fromEntries(PAGES.flatMap((g) => g.items.map(([id, title, Page]) => [id, { title, Page }])));

// 左の目次
function Nav({ route }) {
  return (
    <nav className="nav" aria-label="目次">
      {PAGES.map((g) => (
        <div key={g.group} className="nav-group">
          <p className="nav-group-title">{g.group}</p>
          {g.items.map(([id, title]) => (
            <a key={id} href={id === 'start' ? '#/' : `#/${id}`} className="nav-link" aria-current={route === id ? 'page' : undefined}>{title}</a>
          ))}
        </div>
      ))}
    </nav>
  );
}

// 色の選び方のメニュー(プリセットとカスタムの色相)
function PaletteMenu({ settings, update }) {
  const label = settings.palette === 'custom' ? 'カスタム' : PRESETS.find((p) => p.value === settings.palette)?.label;
  return (
    <PiyoMenu
      trigger={<PiyoButton icon={<span className="dot" />} aria-label={`色: ${label}`}><span className="palette-label">{label}</span></PiyoButton>}
      transition="genie"
      align="end-edge"
      minWidth={220}
    >
      {PRESETS.map((p) => (
        <PiyoMenuItem
          key={p.value}
          icon={<span className="dot" data-piyoron-palette={p.value} />}
          detail={settings.palette === p.value ? <Icon name="check" /> : null}
          onSelect={() => update({ palette: p.value })}
        >
          {p.label}
        </PiyoMenuItem>
      ))}
      <PiyoMenuDivider />
      <div className="menu-hue">
        <span className="caption">カスタム(シード色)</span>
        <input
          type="range"
          className="hue-range"
          min="0"
          max="359"
          value={Math.round(settings.hue)}
          aria-label="シード色の色相"
          onChange={(e) => update({ palette: 'custom', hue: Number(e.target.value) })}
        />
      </div>
    </PiyoMenu>
  );
}

// 上の帯(題名、スタイルと色の切り替え)
function TopBar({ settings, update, onMenu }) {
  return (
    <header className="topbar">
      <PiyoButton className="nav-toggle" icon={<Icon name="menu" />} aria-label="目次" onClick={onMenu} />
      <a href="#/" className="brand">
        <span className="brand-mark" aria-hidden="true" />
        Piyoron UI
      </a>
      <div className="topbar-tools">
        <PiyoTabs
          className="style-tabs"
          items={[{ value: 'plain', label: '普通' }, { value: 'glass', label: 'ガラス' }]}
          value={settings.style}
          onValueChange={(style) => update({ style })}
          aria-label="スタイル"
        />
        <PaletteMenu settings={settings} update={update} />
      </div>
    </header>
  );
}

// カタログ全体
export function App() {
  const [settings, setSettings] = useState(loadSettings);
  const [navOpen, setNavOpen] = useState(false);
  const route = useRoute();
  const page = BY_ID[route] ?? BY_ID.start;
  // 設定の一部を変える
  const update = (part) => setSettings((s) => ({ ...s, ...part }));
  const value = useMemo(() => [settings, update], [settings]);
  const custom = settings.palette === 'custom';

  useEffect(() => saveSettings(settings), [settings]);
  useEffect(() => {
    document.title = route === 'start' ? 'Piyoron UI カタログ' : `${page.title} | Piyoron UI カタログ`;
    setNavOpen(false);
  }, [route, page.title]);

  return (
    <SettingsContext.Provider value={value}>
      {/* スタイルを変えたら、JS が描く面も作り直す */}
      <PiyoTheme
        key={settings.style}
        style={settings.style}
        preset={custom ? undefined : settings.palette}
        seed={custom ? seedFromHue(settings.hue) : undefined}
        reduceMotion={settings.reduceMotion}
        fillOpacity={settings.fillOpacity}
        backdropBlur={settings.backdropBlur}
        className="app"
      >
        <TopBar settings={settings} update={update} onMenu={() => setNavOpen((o) => !o)} />
        <div className="layout">
          <aside className="sidebar" data-open={navOpen ? 'true' : undefined}>
            <Nav route={route} />
          </aside>
          <main className="content">
            <page.Page key={route} />
            <footer className="footer">
              <span>Piyoron UI(MIT ライセンス)</span>
              <a href="https://github.com/Waka-P/PiyoronUI" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.npmjs.com/package/piyoron-ui" target="_blank" rel="noreferrer">npm</a>
            </footer>
          </main>
        </div>
      </PiyoTheme>
    </SettingsContext.Provider>
  );
}


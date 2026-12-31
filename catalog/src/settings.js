// カタログ全体の見た目の設定(スタイル、色、動き、すりガラスの具合)。ページから読んで変えられる

import { createContext, useContext } from 'react';
import { piyoPresets } from 'piyoron-ui/react';

// プリセットの並び(表示名つき)
export const PRESETS = piyoPresets.map((p) => ({ value: p, label: p[0].toUpperCase() + p.slice(1) }));

// 設定の初期値
export const DEFAULT_SETTINGS = { style: 'glass', palette: 'ocean', hue: 330, reduceMotion: false, fillOpacity: 1, backdropBlur: 12 };

// 保存先の名前
const KEY = 'piyoron-catalog-settings';

// 前回の設定を読む(なければ初期値)
export function loadSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

// 設定を保存する
export function saveSettings(settings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    // 保存できない環境では、その場だけで使う
  }
}

// 設定とその変え方を配る
export const SettingsContext = createContext(null);

// 設定を使う。[settings, update] を返す(update には変える所だけ渡す)
export function useSettings() {
  return useContext(SettingsContext);
}

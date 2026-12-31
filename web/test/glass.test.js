// すりガラスの具合のテスト

import test from 'node:test';
import assert from 'node:assert/strict';
import { piyoGlassStyle } from '../src/glass.js';

// 渡したものだけを変数にし、範囲の外は収める
test('すりガラスの具合を CSS 変数にする', () => {
  assert.deepEqual(piyoGlassStyle(), {});
  assert.deepEqual(piyoGlassStyle({ fillOpacity: 0 }), { '--piyo-glass-fill-opacity': '0' });
  assert.deepEqual(piyoGlassStyle({ fillOpacity: 1.5, backdropBlur: 20 }), { '--piyo-glass-fill-opacity': '1', '--piyo-glass-backdrop-blur': '20px' });
});

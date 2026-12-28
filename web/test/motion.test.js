// 動きの計算のテスト

import test from 'node:test';
import assert from 'node:assert/strict';
import { easingFromCss, parseCssNumber } from '../src/motion.js';

// 時間は、圧縮で秒に変わっていてもミリ秒で読める
test('時間をミリ秒で読む', () => {
  assert.equal(parseCssNumber('380ms'), 380);
  assert.equal(parseCssNumber(' .38s'), 380);
  assert.equal(parseCssNumber('0.4s'), 400);
  assert.equal(parseCssNumber('1s'), 1000);
});

// 時間でない値は、数字だけを読む
test('長さと数を読む', () => {
  assert.equal(parseCssNumber('20px'), 20);
  assert.equal(parseCssNumber('.5'), 0.5);
  assert.equal(parseCssNumber(''), 0);
});

// イージングは、圧縮で 0 が省かれていても同じ
test('圧縮したイージングを読む', () => {
  assert.equal(easingFromCss('cubic-bezier(.7, 0, .4, 1)')(0.3), easingFromCss('cubic-bezier(0.7, 0, 0.4, 1)')(0.3));
});

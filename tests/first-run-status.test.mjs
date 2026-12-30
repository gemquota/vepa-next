import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { simStatusFor } from '../src/ui/hud.js';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');

test('first-run states distinguish initialising, empty, active', () => {
  assert.equal(simStatusFor(false, 0).state, 'initialising');
  assert.match(simStatusFor(true, 0).text, /Empty simulation/);
  assert.deepEqual(simStatusFor(true, 1200), { state: 'active', text: '' });
});

test('shell does not present fake zero telemetry as a running sim', () => {
  assert.match(html, /id="sim-status" role="status" aria-live="polite" data-state="initialising"/);
  assert.match(html, /Initialising…\n— TPS · — FPS/);
  assert.doesNotMatch(html, /user-scalable=no/);
});

test('icon-only primary controls have accessible names', () => {
  assert.match(html, /id="play-pause-btn"[^>]*aria-label="Play or pause simulation"/);
  assert.match(html, /id="drawer-minimize-btn"[^>]*aria-label="Minimize drawer"/);
  assert.match(css, /#sim-status\[hidden\]\{display:none\}/);
});

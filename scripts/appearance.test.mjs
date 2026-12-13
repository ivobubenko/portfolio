import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync('dist/' + file, 'utf8');
const script = read('appearance.js');

function boot({ dark = false, saved = null, blocked = false } = {}) {
  const system = new EventTarget();
  system.matches = dark;
  const window = new EventTarget();
  window.matchMedia = () => system;
  const root = { dataset: {} };
  const meta = { 'meta[name="theme-color"]': {}, 'meta[name="color-scheme"]': {} };
  const document = { documentElement: root, querySelector: name => meta[name] };
  const localStorage = {
    getItem() {
      if (blocked) throw new Error('Storage unavailable');
      return saved;
    },
    setItem(key, value) {
      if (blocked) throw new Error('Storage unavailable');
      saved = value;
    },
  };
  runInNewContext(script, { document, window, localStorage });
  return {
    preference: window.portfolioAppearance,
    theme: () => root.dataset.theme,
    color: () => meta['meta[name="theme-color"]'].content,
    saved: () => saved,
    changeSystem(next) {
      system.matches = next;
      system.dispatchEvent(new Event('change'));
    },
  };
}

test('both languages load the same appearance script before content', () => {
  for (const file of ['index.html', 'sk/index.html']) {
    const html = read(file);
    assert.ok(html.split('</head>')[0].includes('<script src="/appearance.js"></script>'));
    assert.doesNotMatch(html, / style="|<script>/);
    for (const mode of ['light', 'dark', 'system']) assert.ok(html.includes('data-mode="' + mode + '"'));
  }
});

test('system mode follows OS changes and updates the browser color', () => {
  const page = boot();
  assert.equal(page.preference.getSnapshot(), 'system');
  assert.equal(page.theme(), 'light');
  assert.equal(page.color(), '#f8fafc');
  page.changeSystem(true);
  assert.equal(page.theme(), 'dark');
  assert.equal(page.color(), '#070a10');
  assert.equal(page.saved(), null);
});

test('manual modes persist and override the OS until system is selected', () => {
  const page = boot({ dark: true });
  page.preference.set('light');
  const next = boot({ saved: page.saved(), dark: true });
  assert.equal(next.theme(), 'light');
  next.preference.set('dark');
  next.changeSystem(false);
  assert.equal(next.theme(), 'dark');
  next.preference.set('system');
  assert.equal(next.theme(), 'light');
  assert.equal(next.saved(), 'system');
});

test('unavailable storage and invalid preferences fall back to system', () => {
  for (const options of [{ blocked: true }, { saved: 'invalid' }]) {
    const page = boot(options);
    assert.equal(page.preference.getSnapshot(), 'system');
    page.preference.set('dark');
    assert.equal(page.theme(), 'dark');
  }
});

function luminance(hex) {
  const [r, g, b] = hex.match(/../g).map(pair => {
    const value = Number.parseInt(pair, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test('theme text, labels, action gradients and focus rings meet AA contrast thresholds', () => {
  const css = readFileSync('src/theme.css', 'utf8');
  const palettes = [...css.matchAll(/:root[^{]*\{([^}]+)\}/g)];
  assert.equal(palettes.length, 2);
  for (const [, block] of palettes) {
    const colors = Object.fromEntries([...block.matchAll(/--([\w-]+): #([\da-f]{6});/g)]
      .map(([, name, hex]) => [name, luminance(hex)]));
    function contrast(text, surface, minimum = 4.5) {
      const [a, b] = [colors[text], colors[surface]];
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      assert.ok(ratio >= minimum, text + ' on ' + surface + ' contrast ' + ratio);
    }
    for (const name of ['text', 'text-secondary', 'text-emphasis', 'accent', 'highlight', 'locale-text',
      'locale-divider', 'section-index', 'nav-text', 'eyebrow', 'intro', 'social', 'pause']) {
      contrast(name, 'page');
    }
    for (const name of ['card-text', 'competency-text', 'text-secondary']) contrast(name, 'surface');
    contrast('tag-text', 'tag-bg');
    contrast('node-label', 'node-outline');
    contrast('action-text', 'action-start');
    contrast('action-text', 'action-end');
    contrast('action-hover-text', 'action-hover');
    for (const bg of ['page', 'surface', 'tag-bg']) contrast('focus', bg, 3);
    for (const stop of ['headline-start', 'headline-mid', 'headline-end']) contrast(stop, 'page', 3);
  }
});

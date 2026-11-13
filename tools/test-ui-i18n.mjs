#!/usr/bin/env node
/**
 * Korean UI language regressions. Run: node tools/test-ui-i18n.mjs
 *
 * Imports the real tables, language resolver, font loader, typography and journal wrapping.
 * The CSS hook resolves and reads the actual stylesheets, but does not render them. The canvas
 * double gives one art px per code point in full-size roles: it tests word boundaries, not glyph
 * metrics. Browser layout, font loading and language clicks are checked by sandbox/title_ui.json
 * and sandbox/i18n.ko.json with tools/check.mjs --strict.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { register } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  LANGS, LANG_CODES, LANG_KEY, normalizeLang, resolveLang, setLang, getLang, saveLang,
  isCJK, registerStrings, t, tn, tlist,
} from '../src/engine/i18n/I18n.js';
import { ROOT, uiTableFiles, markupOf } from './lib/i18n.mjs';

// Browser modules are checked by the root tsconfig with DOM globals. Load the same files by URL
// here so tools/tsconfig does not re-check that browser graph under Node's timer/font globals.
const sourceModule = (name) => import(pathToFileURL(path.join(ROOT, 'src', name)).href);
const { FONT_SETS, FontLoader } = await sourceModule('engine/ui/FontLoader.js');
const { TYPE, rolesAt, aliasSpecs, roleFonts, lines, setPx, UP } = await sourceModule('engine/ui/layout/type.js');
const { LOGO_FONT } = await sourceModule('engine/ui/art/logo.js');

const started = performance.now();
let passed = 0;
const failures = [];
async function check(name, fn) {
  try { await fn(); passed++; } catch (error) {
    failures.push(name + ': ' + (error instanceof Error ? error.message : String(error)));
  }
}

const cssImports = new Map();
const cssImportName = 'luminati.test-ui-i18n.css-imports';
const cssImportKey = Symbol.for(cssImportName);
const originalCssImports = Object.getOwnPropertyDescriptor(globalThis, cssImportKey);
// register() is available from Node 20.6, including this project's 20.19 minimum. Its loader
// runs in another realm, so the generated CSS module records the real bytes in this realm before
// the production import resolves. No message-channel race or copied production importer.
const cssLoader = `
  import { readFile } from 'node:fs/promises';
  export async function load(url, context, nextLoad) {
    if (!url.endsWith('.css')) return nextLoad(url, context);
    const css = await readFile(new URL(url), 'utf8');
    return {
      format: 'module', shortCircuit: true,
      source: 'globalThis[Symbol.for(${JSON.stringify(cssImportName)})].set(' +
        JSON.stringify(url) + ',' + JSON.stringify(css) + '); export default {};',
    };
  }
`;
const oldLanguage = getLang();
const originals = new Map(['document', 'localStorage', 'navigator'].map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
const saved = new Map();
const storage = {
  getItem(key) { return saved.get(key) ?? null; },
  setItem(key, value) { saved.set(key, String(value)); },
};
const canvasContext = {
  font: '',
  measureText(text) { return { width: [...String(text)].length * 8 }; },
};
const documentDouble = {
  documentElement: { lang: '' },
  createElement(tag) {
    assert.equal(tag, 'canvas', 'the wrapping test only supplies a canvas');
    return { getContext(kind) { assert.equal(kind, '2d'); return canvasContext; } };
  },
};
Object.defineProperty(globalThis, 'document', { configurable: true, value: documentDouble });
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage });
Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { language: 'ko-KR', languages: ['ko-KR'] } });

let uiEntries = 0;
let tableCount = 0;
try {
  Object.defineProperty(globalThis, cssImportKey, { configurable: true, value: cssImports });
  register('data:text/javascript,' + encodeURIComponent(cssLoader), import.meta.url);
  const { wrapLines } = await sourceModule('engine/ui/Journal.js');
  const { TITLE_LANGUAGES } = await sourceModule('engine/ui/TitleScreen.js');
  await check('four supported languages, including the title row', () => {
    assert.deepEqual([...LANG_CODES], ['en', 'ja', 'zh', 'ko']);
    assert.deepEqual(TITLE_LANGUAGES.map(({ code, label }) => [code, label]), [
      ['en', 'EN'], ['ja', '日本語'], ['zh', '中文'], ['ko', '한국어'],
    ]);
    assert.deepEqual(LANGS.ko, { tag: 'ko', name: '한국어' });
  });
  await check('Korean language normalization, existing languages and invalid inputs', () => {
    for (const input of ['ko', 'ko-KR', 'KO-kr', ' ko_KR ']) assert.equal(normalizeLang(input), 'ko', input);
    assert.equal(normalizeLang('ja-JP'), 'ja');
    assert.equal(normalizeLang('zh-Hans'), 'zh');
    assert.equal(normalizeLang('en_US'), 'en');
    for (const input of ['', 'kr', 'kor', 'korean', 'fr', null, undefined, 42, {}]) assert.equal(normalizeLang(input), null);
  });
  await check('query overrides saved language and does not overwrite it', () => {
    saved.set(LANG_KEY, 'ko');
    assert.equal(resolveLang({ search: '?lang=ja' }), 'ja');
    assert.equal(saved.get(LANG_KEY), 'ko');
    saved.set(LANG_KEY, 'zh');
    assert.equal(resolveLang({ search: '?lang=ko-KR' }), 'ko');
    assert.equal(saved.get(LANG_KEY), 'zh');
    assert.equal(resolveLang({ search: '?lang=ko', storage: { getItem() { throw new Error('query must avoid storage'); } } }), 'ko');
  });
  await check('saved Korean, invalid values, unavailable storage and English default', () => {
    saved.set(LANG_KEY, 'ko-KR');
    assert.equal(resolveLang({ search: '' }), 'ko');
    assert.equal(resolveLang({ search: '?lang=fr' }), 'ko');
    saved.set(LANG_KEY, 'invalid');
    assert.equal(resolveLang({ search: '' }), 'en');
    assert.equal(resolveLang({ search: '', storage: null }), 'en');
    assert.equal(resolveLang({ search: '', storage: { getItem() { throw new Error('disabled'); } } }), 'en');
    saved.clear();
    assert.equal(resolveLang({ search: '' }), 'en', 'browser locale alone must not change the language');
  });
  await check('saving Korean survives a later resolution and writes html lang', () => {
    assert.equal(saveLang('ko-KR'), 'ko');
    assert.equal(saved.get(LANG_KEY), 'ko');
    assert.equal(resolveLang({ search: '' }), 'ko');
    assert.equal(setLang('ko-KR'), 'ko');
    assert.equal(getLang(), 'ko');
    assert.equal(documentDouble.documentElement.lang, 'ko');
    setLang('zh');
    assert.equal(documentDouble.documentElement.lang, 'zh-Hans');
    setLang('unsupported');
    assert.equal(documentDouble.documentElement.lang, 'en');
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { setItem() { throw new Error('disabled'); } } });
    assert.equal(saveLang('ko'), 'ko', 'disabled storage must not prevent the current choice');
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage });
  });

  // Inspect string slots or the actual property reads of a function entry. All supplied values
  // are distinctive markers, so an entry that drops or renames a variable fails at runtime too.
  const slotsOf = (entry) => {
    const names = new Set();
    const visit = (value) => {
      if (typeof value === 'function') {
        value(new Proxy({}, { get(_target, key) {
          if (typeof key !== 'string') return undefined;
          names.add(key);
          return '[slot:' + key + ']';
        } }));
      } else if (typeof value === 'string') {
        for (const m of value.matchAll(/\{([A-Za-z0-9_]+)\}/g)) names.add(m[1]);
      } else if (value && typeof value === 'object') {
        for (const v of Object.values(value)) visit(v);
      }
    };
    visit(entry);
    return [...names].sort();
  };
  const seen = new Set();
  // Formats containing only variables/punctuation have no prose to translate. After removing
  // slots, Latin words are limited to the brand, compass letters and the game's stat labels.
  // A copied English sentence ("Attack +{n}", for example) still fails.
  const latinWords = new Set(['Luminati', 'HP', 'MP', 'SP', 'XP', 'Lv', 'G', 'N', 'S', 'E', 'W', 'ATK', 'DEF']);
  for (const file of uiTableFiles()) {
    const mod = await import(pathToFileURL(path.join(ROOT, file)).href);
    for (const table of Object.values(mod)) {
      if (!table || typeof table !== 'object' || !table.en || seen.has(table)) continue;
      seen.add(table);
      const ns = 'ui_i18n_test_' + tableCount++;
      await check(file + ': exact Korean/English key parity', () => {
        assert.ok(table.ko && typeof table.ko === 'object', 'Korean table missing');
        assert.deepEqual(Object.keys(table.ko).sort(), Object.keys(table.en).sort());
      });
      registerStrings(ns, table);
      for (const [key, en] of Object.entries(table.en)) {
        uiEntries++;
        await check(file + ' ' + key + ': Korean text and interpolation', () => {
          const ko = table.ko?.[key];
          assert.ok(typeof ko === 'string' || typeof ko === 'function' || (ko && typeof ko === 'object'), 'missing or invalid translation');
          const names = slotsOf(en);
          assert.deepEqual(slotsOf(ko), names, 'interpolation variable names differ');
          if (typeof ko === 'string') {
            assert.ok(ko.trim(), 'empty translation');
            const literalWords = ko.replace(/\{[A-Za-z0-9_]+\}/g, '').match(/\p{L}+/gu) ?? [];
            assert.ok(/\p{Script=Hangul}/u.test(ko) || literalWords.every((word) => latinWords.has(word)), 'untranslated literal text: ' + ko);
            assert.doesNotMatch(ko, /[\p{Script=Hiragana}\p{Script=Katakana}]/u, 'Japanese placeholder target');
          }
          for (const count of [0, 1, 2, 17]) {
            const vars = Object.fromEntries(names.map((name) => [name, name === 'n' ? count : '[slot:' + name + ']']));
            setLang('ko');
            const value = t(ns + '.' + key, vars);
            assert.ok(typeof value === 'string' && value.trim(), 'empty lookup');
            assert.doesNotMatch(value, /\b(?:undefined|NaN)\b|\{[A-Za-z0-9_]+\}/, 'unfilled variable');
            assert.notEqual(value, ns + '.' + key, 'lookup returned its key');
            for (const name of names) assert.ok(value.includes(String(vars[name])), 'dropped variable ' + name + ': ' + value);
            if (names.includes('n')) {
              const counted = tn(ns + '.' + key, count, vars);
              assert.ok(counted.includes(String(count)), 'count was dropped: ' + counted);
              assert.doesNotMatch(counted, /\{n\}|\b(?:undefined|NaN)\b/);
            }
          }
        });
      }
    }
  }
  await check('all shipped UI entries are covered', () => {
    assert.equal(tableCount, 12);
    assert.equal(uiEntries, 426);
  });
  await check('Korean fallback and count rules keep English behavior intact', () => {
    registerStrings('ui_i18n_rules', {
      en: { fallback: 'English fallback', gold: 'Found {item}: {Treasure}', count: { one: '{n} item', other: '{n} items' } },
      ko: { gold: '발견 {item}: {보물}', count: '아이템 {n}개' },
    });
    setLang('ko');
    assert.equal(t('ui_i18n_rules.fallback'), 'English fallback');
    assert.equal(t('ui_i18n_rules.gold', { item: '반지' }), '발견 반지: {보물}');
    assert.equal(t('ui_i18n_rules.missing'), 'ui_i18n_rules.missing');
    for (const count of [0, 1, 2, 17]) assert.equal(tn('ui_i18n_rules.count', count), '아이템 ' + count + '개');
    for (const kind of /** @type {const} */ (['conjunction', 'disjunction'])) {
      assert.equal(tlist(['불', '물', '바람'], kind), new Intl.ListFormat('ko', { style: 'long', type: kind }).format(['불', '물', '바람']));
    }
    setLang('en');
    assert.equal(tn('ui_i18n_rules.count', 1), '1 item');
    assert.equal(tn('ui_i18n_rules.count', 2), '2 items');
  });

  await check('Korean uses its own font set, role stacks, logo and Latin aliases', () => {
    setLang('ko');
    setPx(2);
    assert.equal(isCJK(), true);
    assert.deepEqual(Object.keys(TYPE.ko).sort(), Object.keys(TYPE.en).sort());
    const loader = new FontLoader({ lang: 'ko', mode: 'local', px: 3 });
    assert.deepEqual(loader.sets.map((set) => set.id), ['latin', 'ko']);
    assert.equal(loader.sets[1], FONT_SETS.ko);
    assert.equal(loader.report.lang, 'ko');
    assert.equal(loader.report.mode, 'local');
    assert.match(FONT_SETS.ko.query, /family=Noto\+Sans\+KR:wght@500;700;900/);
    assert.ok(/\p{Script=Hangul}/u.test(FONT_SETS.ko.sample), 'probe must test Korean glyphs');
    assert.equal(FONT_SETS.ko.faces.length, 3);
    for (const weight of [500, 700, 900]) assert.ok(FONT_SETS.ko.faces.includes(weight + ' 16px "Noto Sans KR"'));
    for (const px of [2, 3, 4]) {
      const roles = rolesAt('ko', px);
      for (const name of ['head', 'name', 'body', 'line', 'small', 'val']) {
        assert.match(roles[name].family, /"Noto Sans KR"/, name);
        assert.doesNotMatch(roles[name].family, /Noto Sans (JP|SC)/, name);
        assert.equal(roles[name].cjk, true, name);
      }
      for (const name of ['num', 'big', 'numL', 'tiny']) assert.deepEqual(roles[name], TYPE.en[name], name + ': Latin role changed');
      const aliases = aliasSpecs('ko', px);
      assert.equal(aliases.length, 6);
      assert.ok(aliases.every((a) => Number.isFinite(a.sizeAdjust) && a.sizeAdjust > 0 && Number.isInteger(a.k) && a.k > 0));
    }
    assert.ok(roleFonts().some((f) => f.includes('"Noto Sans KR"')));
    assert.match(LOGO_FONT.ko[0], /"Noto Sans KR"/);
    assert.deepEqual(new FontLoader({ lang: 'ja', mode: 'local' }).sets.map((set) => set.id), ['latin', 'ja']);
    assert.deepEqual(new FontLoader({ lang: 'zh', mode: 'local' }).sets.map((set) => set.id), ['latin', 'zh']);
    assert.deepEqual(new FontLoader({ lang: 'en', mode: 'local' }).sets.map((set) => set.id), ['latin']);
  });
  await check('the production local importer resolves Korean CSS and existing bundled font assets', async () => {
    await FONT_SETS.ko.local();
    for (const weight of [500, 700, 900]) {
      const cssUrl = import.meta.resolve('@fontsource/noto-sans-kr/' + weight + '.css');
      const css = cssImports.get(cssUrl);
      assert.ok(css, 'production importer did not load ' + weight + '.css');
      assert.match(css, /font-family:\s*['"]Noto Sans KR['"]/);
      const assets = [...css.matchAll(/url\(['"]?([^)'"]+)['"]?\)/g)].map((m) => new URL(m[1], cssUrl));
      assert.ok(assets.length > 0, 'no bundled font files');
      for (const asset of assets) assert.ok(fs.statSync(fileURLToPath(asset)).size > 0, asset.href);
      const ranges = [...css.matchAll(/unicode-range:\s*([^;]+);/g)].flatMap((m) =>
        [...m[1].matchAll(/U\+([0-9a-f?]+)(?:-([0-9a-f]+))?/ig)].map((r) => [
          parseInt(r[1].replace(/\?/g, '0'), 16),
          parseInt(r[2] ?? r[1].replace(/\?/g, 'f'), 16),
        ]));
      for (const ch of '한국어신더워치고개회복물약길잡이돌') {
        const cp = ch.codePointAt(0);
        assert.ok(ranges.some(([lo, hi]) => lo <= cp && cp <= hi), weight + ': no advertised glyph range for ' + ch);
      }
    }
  });
  await check('Korean names retain word spaces; Japanese and Chinese hints stay unspaced', () => {
    setPx(2);
    setLang('ko');
    assert.deepEqual(lines('회복 물약', 'name', 100), ['회복 물약']);
    assert.deepEqual(lines('별내림 골짜기', 'name', 3), ['별내림', '골짜기']);
    assert.deepEqual(lines('길잡이 돌 야영지', 'name', 5), ['길잡이 돌', '야영지']);
    assert.equal(UP('길잡이 돌 Lv 5'), '길잡이 돌 Lv 5');
    setLang('ja');
    assert.deepEqual(lines('星降り\u200bの谷', 'name', 100), ['星降りの谷']);
    setLang('zh');
    assert.deepEqual(lines('烬望\u200b隘口', 'name', 100), ['烬望隘口']);
    setLang('en');
    assert.deepEqual(lines('Cinderwatch Pass', 'name', 100), ['Cinderwatch Pass']);
  });
  await check('Korean journal lines preserve particles and spaces between words', () => {
    setLang('ko');
    const text = '만나는 사람들의 부탁이 이곳에 기록됩니다.';
    const wrapped = wrapLines(text, 'line', 11);
    assert.deepEqual(wrapped, ['만나는 사람들의', '부탁이 이곳에', '기록됩니다.']);
    assert.equal(wrapped.join(' '), text);
    assert.ok(wrapped.some((line) => line.includes('부탁이')), 'the particle must remain in its word');
  });
  await check('Korean journal wrapping handles overlong words and balanced gold spans', () => {
    setLang('ko');
    const long = '가나다라마바사아자차카타파하';
    const wrapped = wrapLines(long, 'line', 5);
    assert.deepEqual(wrapped, ['가나다라마', '바사아자차', '카타파하']);
    assert.equal(wrapped.join(''), long);
    const marked = wrapLines('만나는 {사람들의 부탁이} 이곳에 기록됩니다.', 'line', 11);
    assert.deepEqual(marked, ['만나는 {사람들의}', '{부탁이} 이곳에', '기록됩니다.']);
    assert.ok(marked.every((line) => markupOf(line).balanced), 'a broken line must not leave an open emphasis span');
    const longGold = wrapLines('{' + long + '}', 'line', 5);
    assert.equal(longGold.map((line) => line.replace(/[{}]/g, '')).join(''), long);
    assert.ok(longGold.every((line) => markupOf(line).balanced));
  });
} finally {
  setLang(oldLanguage);
  // The async loader lasts for this test process; restore its application-realm record and DOM.
  if (originalCssImports) Object.defineProperty(globalThis, cssImportKey, originalCssImports);
  else Reflect.deleteProperty(globalThis, cssImportKey);
  for (const [key, descriptor] of originals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
}
for (const failure of failures) console.error('  FAIL ' + failure);
console.log('UI i18n self-test: ' + passed + ' passed, ' + failures.length + ' failed; ' + uiEntries + ' entries in ' + tableCount + ' tables (' + Math.round(performance.now() - started) + ' ms)');
process.exitCode = failures.length ? 1 : 0;

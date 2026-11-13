/**
 * Define a UI string table with each key written once. A row's columns follow the explicit
 * language order at its call site; the result is the same synchronous, namespaced StringTable
 * used by registerStrings and coreStringsOf. This keeps added languages within the initial
 * JavaScript budget without fetching unrelated feature tables or changing UI initialization.
 *
 * @param {readonly ['en', ...('ja'|'zh'|'ko')[]]} languages English first, then the declared translations
 * @param {Record<string, import('../I18n.js').StringEntry[]>} rows key → one entry per language
 * @returns {import('../I18n.js').StringTable}
 */
export function defineStrings(languages, rows) {
  if (new Set(languages).size !== languages.length) throw new Error('UI string languages must be unique');
  /** @type {import('../I18n.js').StringTable} */
  const table = { en: Object.create(null) };
  for (const lang of languages) table[lang] = Object.create(null);
  for (const [key, values] of Object.entries(rows)) {
    if (!Array.isArray(values) || values.length !== languages.length) {
      throw new Error(`UI string row "${key}" needs ${languages.length} translations`);
    }
    for (let i = 0; i < languages.length; i++) table[languages[i]][key] = values[i];
  }
  return table;
}

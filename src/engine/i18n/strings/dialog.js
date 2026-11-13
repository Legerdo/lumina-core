/**
 * UI strings, namespace 'dialog' (docs/specs/I18N.md §2): the dialog box, its choices and the
 * interaction prompt. Owner: B-dialog (docs/specs/PIXEL_UI.md §8). A core namespace: registered by
 * the UI root (strings/index.js), so `t('dialog.<key>')` works on every page with a UI (DialogBox and
 * InteractPrompt register it themselves when they are made without a UI root).
 *
 * Keys are ids, not English; each language a table of key → string (`{var}` slots) or function.
 * The words follow the glossary (docs/specs/I18N_GLOSSARY.md §6: talk 話す / 交谈).
 *
 * - `window`      the dialog window's accessible name (role="dialog")
 * - `choices`     the choice list's accessible name
 * - `portrait`    the portrait's accessible name ({name}: the speaker, as shown)
 * - `next`        the advance mark (▼: more to read)
 * - `end`         the last line's mark (◆: the conversation ends)
 * - `prompt.talk` the prompt's default label (`InteractPrompt.show(pos)` without one; the game
 *                 passes its own translated verbs)
 */
import { defineStrings } from './define.js';

// Columns: English, Japanese, Simplified Chinese, Korean.
const table = defineStrings(['en', 'ja', 'zh', 'ko'], {
  "window": ["Dialogue", "会話", "对话", "대화"],
  "choices": ["Choices", "選択肢", "选项", "선택지"],
  "portrait": ["Portrait of {name}", "{name}の肖像", "{name}的肖像", "{name}의 초상"],
  "next": ["More", "次へ", "继续", "계속"],
  "end": ["End", "終わり", "结束", "종료"],
  "prompt.talk": ["Talk", "話す", "交谈", "대화"],
});
export default table;

/**
 * UI strings, namespace 'title' (docs/specs/I18N.md §2): the title screen. Owner: B-title
 * (docs/specs/PIXEL_UI.md §8). A core namespace: registered by the UI root (strings/index.js), so
 * `t('title.<key>')` works on every page with a UI.
 *
 * Keys are ids, not English; each language a table of key → string (`{var}` slots) or function.
 * Key names stay Latin in every language (they are drawn as keycaps beside these words, never inside
 * them: the gap after a keycap is the layout's, so no entry starts with a space).
 *
 * - `name`: the title's default text when the caller gives none (the engine's name: a brand, not
 *   translated).
 * - `pressAnyKey`: the prompt of a title without a menu; a level passes its own
 *   `environment.title.prompt` ("Press any key" in the shipped levels), translated by the level's
 *   content table under the text key the level holds for it (its `textKeys['title.prompt']`,
 *   docs/specs/I18N.md §4.2) — a blank one is the UI string `game.default.prompt`; both must agree
 *   with these.
 * - `credit`: the footer when the caller gives none.
 * - `chooseLevel`: the label after the ← → keycaps under the level chooser.
 * - `travelTo`: the prompt (after the Enter / A keycaps) once another level is chosen.
 * - `prevLevel` / `nextLevel`: the chooser's arrows (aria labels).
 * - `choose` / `start`: the menu's key hints (↑ ↓ Choose · Space Start), as mockup G.
 * - `menu`: the menu's aria label.
 * - `language`: the language row (its aria label and the hint while it has the focus).
 * - `langSwitch` / `langBack`: the language row's hints while it has the focus (Enter Switch · Esc
 *   Back).
 */
import { defineStrings } from './define.js';

// Columns: English, Japanese, Simplified Chinese, Korean.
const table = defineStrings(['en', 'ja', 'zh', 'ko'], {
  "name": ["Luminati", "Luminati", "Luminati", "Luminati"],
  "pressAnyKey": ["Press any key", "何かキーを押してください", "按任意键开始", "아무 키나 누르세요"],
  "credit": ["Luminati 2.5D Pixel-Art Engine · three.js", "Luminati 2.5D ピクセルアートエンジン・three.js", "Luminati 2.5D 像素艺术引擎 · three.js", "Luminati 2.5D 픽셀 아트 엔진 · three.js"],
  "chooseLevel": ["Choose a level", "行き先を選ぶ", "选择目的地", "목적지 선택"],
  "travelTo": ["Travel to {label}", "{label}へ向かう", "前往{label}", "{label} 여행 시작"],
  "prevLevel": ["Previous level", "前の行き先", "上一个目的地", "이전 목적지"],
  "nextLevel": ["Next level", "次の行き先", "下一个目的地", "다음 목적지"],
  "choose": ["Choose", "選択", "选择", "선택"],
  "start": ["Start", "決定", "开始", "시작"],
  "menu": ["Title menu", "タイトルメニュー", "标题菜单", "타이틀 메뉴"],
  "language": ["Language", "言語", "语言", "언어"],
  "langSwitch": ["Switch", "切り替え", "切换", "변경"],
  "langBack": ["Back", "戻る", "返回", "뒤로"],
});
export default table;

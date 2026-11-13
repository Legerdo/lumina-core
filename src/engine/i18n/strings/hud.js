/**
 * UI strings, namespace 'hud' (docs/specs/I18N.md §2): the HUD (location plate, clock, controls
 * legend, toasts), the area banner. Owner: B-hud (docs/specs/PIXEL_UI.md §8). A core namespace:
 * registered by the UI root (strings/index.js), so `t('hud.<key>')` works on every page with a UI.
 *
 * Keys are ids, not English; each language a table of key → string (`{var}` slots) or function.
 * - `controls`, `hide`: the legend's heading and its footer ([H] Hide controls; the gap after the
 *   keycap is CSS, never a space in the string); `show`: the folded legend's tab ([H] Show controls).
 * - `control.<id>`: the labels of the HUD's default legend (`DEFAULT_CONTROLS` ids). The game's own
 *   legend rows (src/game/Game.js, combat bindings) are translated by their owners and passed in;
 *   these ids are free for them to reuse where the words are the same. The words are the game's
 *   (strings/game.js `controls.*`, the canonical legend vocabulary, I18N_GLOSSARY.md): one key
 *   reads the same in every legend.
 * - `phase.<id>`: the clock's phases (`timePhase()` ids; the glossary, I18N_GLOSSARY.md §6).
 * - `key.<left|up|right|down>`: the arrow keycaps' accessible names (`createKeycaps`).
 * - `clock`: the clock's accessible name.
 * Key names on keycaps (Space, Shift, Esc …) stay Latin in every language and are not here.
 */
import { defineStrings } from './define.js';

// Columns: English, Japanese, Simplified Chinese, Korean.
const table = defineStrings(['en', 'ja', 'zh', 'ko'], {
  "controls": ["Controls", "操作", "操作", "조작법"],
  "hide": ["Hide controls", "操作説明を隠す", "隐藏操作说明", "조작법 숨기기"],
  "show": ["Show controls", "操作説明を表示", "显示操作说明", "조작법 보기"],
  "control.move": ["Move", "移動", "移动", "이동"],
  "control.run": ["Run", "ダッシュ", "奔跑", "달리기"],
  "control.talk": ["Talk / Confirm", "話す／決定", "交谈／确认", "대화 / 확인"],
  "control.choose": ["Choose an answer", "答えを選ぶ", "选择回答", "답변 선택"],
  "control.rotate": ["Rotate camera", "カメラ回転", "旋转镜头", "카메라 회전"],
  "control.zoom": ["Zoom (or wheel)", "ズーム（ホイールも可）", "缩放（或滚轮）", "확대/축소 (또는 휠)"],
  "control.map": ["World map", "ワールドマップ", "世界地图", "세계 지도"],
  "control.time": ["Time of day", "時間帯", "时段", "시간대"],
  "control.weather": ["Weather", "天気", "天气", "날씨"],
  "control.photo": ["Photo mode", "フォトモード", "拍照模式", "사진 모드"],
  "control.music": ["Music", "音楽", "音乐", "음악"],
  "control.debug": ["Debug panel", "デバッグパネル", "调试面板", "디버그 패널"],
  "phase.night": ["Night", "夜", "夜晚", "밤"],
  "phase.dawn": ["Dawn", "夜明け", "黎明", "새벽"],
  "phase.morning": ["Morning", "朝", "清晨", "아침"],
  "phase.midday": ["Midday", "真昼", "正午", "정오"],
  "phase.afternoon": ["Afternoon", "昼下がり", "午后", "오후"],
  "phase.golden": ["Golden Hour", "夕映え", "夕照", "노을녘"],
  "phase.dusk": ["Dusk", "黄昏", "黄昏", "해질녘"],
  "key.left": ["Left arrow", "左矢印", "左箭头", "왼쪽 화살표"],
  "key.up": ["Up arrow", "上矢印", "上箭头", "위쪽 화살표"],
  "key.right": ["Right arrow", "右矢印", "右箭头", "오른쪽 화살표"],
  "key.down": ["Down arrow", "下矢印", "下箭头", "아래쪽 화살표"],
  "clock": ["{time}, {phase}", "{time}、{phase}", "{time}，{phase}", "{time}, {phase}"],
});
export default table;

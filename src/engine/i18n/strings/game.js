/**
 * UI strings, namespace 'game' (docs/specs/I18N.md §2): the game's own lines (controls, toasts,
 * prompts, loading steps). Owner: G-game (docs/specs/PIXEL_UI.md §8). A core namespace: registered
 * by the UI root (strings/index.js), so `t('game.<key>')` works on every page with a UI — and by
 * src/main.js at the top of boot (the loading screen's steps and error page are in it).
 *
 * Keys are ids, not English; each language a table of key → string (`{var}` slots) or function.
 *
 * - `controls.<id>`: the controls legend's rows (Game.js CONTROLS, JOURNAL_CONTROL, PARTY_CONTROL;
 *   the row's `id` is the key's last part).
 * - `prompt.<id>`: the interaction prompt's built-in verbs (Game.js `promptLabel`: an interactable's
 *   English label Talk / Examine / Knock / Read / Look / Enter / Rest / Open → its id,
 *   ContentKeys.js `BUILTIN_LABELS`) — also when an exit's or an event's data label is one of them.
 *   Any other data label is a content unit (`loc(textKeyOf(object, 'label'), label)`).
 * - `toast.*`: the game's toasts, whole sentences (the weather indoors is `toast.outside.<weather>`;
 *   the time of day toasts the clock's phase name, HUD.js `phaseName`).
 * - `default.*`: the code defaults that stand in for blank data (I18N.md §4.8: UI strings, never
 *   content): a villager without a name, a sign without a speaker, a waystone without a name, the
 *   chest's and the waystone's examine lines on a peaceful level, an interactable without text, the
 *   title screen's subtitle / prompt / credit, a villager's item for sale (`item`; its identity stays
 *   'Crisp Apple'). A name written into data — the catalog's Signpost, Villager and Waystone, the
 *   Untitled boot gives a level without a name, the Untitled campaign of a campaign without one —
 *   is data: a common term (`term()`).
 * - `load.*`: the loading screen's steps (src/main.js, Game.js, World.js).
 * - `page.title`, `error.*`: the browser tab's title and the loading screen's error page (src/main.js).
 *
 * Latin stays Latin (I18N.md §2): key names (WASD, Shift, P, Esc …) and the engine's name.
 */
import { defineStrings } from './define.js';

// Columns: English, Japanese, Simplified Chinese, Korean.
const table = defineStrings(['en', 'ja', 'zh', 'ko'], {
  "controls.move": ["Move", "移動", "移动", "이동"],
  "controls.run": ["Run", "ダッシュ", "奔跑", "달리기"],
  "controls.talk": ["Talk / Examine", "話す／調べる", "交谈／查看", "대화 / 조사"],
  "controls.choose": ["Choose an answer", "答えを選ぶ", "选择回答", "답변 선택"],
  "controls.camera": ["Rotate camera", "カメラ回転", "旋转镜头", "카메라 회전"],
  "controls.zoom": ["Zoom (or wheel)", "ズーム（ホイールも可）", "缩放（或滚轮）", "확대/축소 (또는 휠)"],
  "controls.map": ["World map", "ワールドマップ", "世界地图", "세계 지도"],
  "controls.time": ["Time of day", "時間帯", "时段", "시간대"],
  "controls.weather": ["Weather", "天気", "天气", "날씨"],
  "controls.photo": ["Photo mode", "フォトモード", "拍照模式", "사진 모드"],
  "controls.music": ["Music", "音楽", "音乐", "음악"],
  "controls.debug": ["Debug panel", "デバッグパネル", "调试面板", "디버그 패널"],
  "controls.journal": ["Journal", "日誌", "日志", "일지"],
  "controls.party": ["Party", "パーティ", "队伍", "파티"],

  "prompt.talk": ["Talk", "話す", "交谈", "대화"],
  "prompt.examine": ["Examine", "調べる", "查看", "조사"],
  "prompt.knock": ["Knock", "ノックする", "敲门", "문 두드리기"],
  "prompt.read": ["Read", "読む", "阅读", "읽기"],
  "prompt.look": ["Look", "調べる", "查看", "살펴보기"],
  "prompt.enter": ["Enter", "入る", "进入", "들어가기"],
  "prompt.rest": ["Rest", "休む", "休息", "휴식"],
  "prompt.open": ["Open", "開ける", "打开", "열기"],

  "toast.noParty": ["No one travels with you.", "同行している仲間はいない。", "没有同伴与你同行。", "함께 여행하는 동료가 없습니다."],
  "toast.weather.clear": ["Clear skies", "快晴", "晴空", "맑은 하늘"],
  "toast.weather.rain": ["Rain", "雨", "降雨", "비"],
  "toast.weather.snow": ["Snowfall", "雪", "降雪", "눈"],
  "toast.outside.clear": ["Clear skies outside", "外は快晴", "外面天色晴朗", "밖은 맑습니다"],
  "toast.outside.rain": ["Rain outside", "外は雨", "外面在下雨", "밖에 비가 내립니다"],
  "toast.outside.snow": ["Snowfall outside", "外は雪", "外面在下雪", "밖에 눈이 내립니다"],
  "toast.foes": ["Not while foes are near", "敵が近くにいる間は使えない", "附近有敌人时无法使用", "주변에 적이 있어 할 수 없습니다"],
  "toast.photo": ["Photo mode · {P} or {Esc} to return", "フォトモード・{P} か {Esc} で戻る", "拍照模式 · 按 {P} 或 {Esc} 返回", "사진 모드 · {P} 또는 {Esc}로 돌아가기"],
  "toast.rested": ["You feel well rested.", "ぐっすり眠って、疲れが取れた。", "你睡了个好觉，精神焕发。", "충분히 쉬었습니다."],
  "toast.musicOn": ["♪ Music on", "♪ 音楽オン", "♪ 音乐开启", "♪ 음악 켜짐"],
  "toast.musicOff": ["Music off", "音楽オフ", "音乐关闭", "음악 꺼짐"],

  "default.signpost": ["Signpost", "立て札", "指示牌", "이정표"],
  "default.villager": ["Villager", "村人", "村民", "마을 주민"],
  "default.waystone": ["Waystone", "道標石", "路标石", "길잡이 돌"],
  "default.chest": ["The chest is locked tight.", "宝箱には固く鍵がかかっている。", "宝箱锁得严严实实。", "상자가 단단히 잠겨 있습니다."],
  "default.waystoneText": ["An old waystone hums quietly.", "古い道標石が静かにうなっている。", "一块古老的路标石正低声嗡鸣。", "오래된 길잡이 돌이 나지막이 울립니다."],
  "default.nothing": ["Nothing of note.", "特に変わったところはない。", "没有什么特别的。", "특별한 것은 없습니다."],
  "default.subtitle": ["A Luminati 2.5D Level", "Luminati 2.5D のステージ", "Luminati 2.5D 关卡", "Luminati 2.5D 레벨"],
  "default.prompt": ["Press any key", "何かキーを押してください", "按任意键开始", "아무 키나 누르세요"],
  "default.credit": ["Luminati 2.5D Pixel-Art Engine · three.js", "Luminati 2.5D ピクセルアートエンジン・three.js", "Luminati 2.5D 像素艺术引擎 · three.js", "Luminati 2.5D 픽셀 아트 엔진 · three.js"],
  "default.item": ["Crisp Apple", "もぎたてりんご", "脆甜苹果", "아삭한 사과"],

  "load.map": ["Reading the map", "地図を広げています", "正在展开地图", "지도를 읽는 중"],
  "load.textures": ["Painting textures", "テクスチャを描いています", "正在绘制纹理", "질감을 그리는 중"],
  "load.land": ["Raising the land", "大地を形づくっています", "正在塑造大地", "땅을 빚는 중"],
  "load.village": ["Building the village", "村を建てています", "正在建造村庄", "마을을 짓는 중"],
  "load.forest": ["Planting the forest", "森に木を植えています", "正在种植森林", "숲을 심는 중"],
  "load.water": ["Letting the water run", "水を流しています", "正在引来流水", "물을 흘려보내는 중"],
  "load.meadow": ["Growing the meadow", "草原を育てています", "正在培育草地", "풀밭을 가꾸는 중"],
  "load.lights": ["Lighting the lanterns", "ランタンに火を灯しています", "正在点亮灯笼", "등불을 켜는 중"],
  "load.merge": ["Merging meshes", "メッシュを結合しています", "正在合并网格", "메시를 합치는 중"],
  "load.villagers": ["Waking the villagers", "村人を起こしています", "正在唤醒村民", "마을 사람들을 깨우는 중"],
  "load.blades": ["Sharpening blades", "剣を研いでいます", "正在磨砺刀刃", "칼날을 벼리는 중"],
  "load.warmup": ["Warming up the lanterns", "ランタンを温めています", "正在预热灯笼", "등불을 준비하는 중"],
  "load.ready": ["Ready", "準備完了", "准备就绪", "준비 완료"],

  "page.title": ["{name} — Luminati 2.5D Pixel-Art Engine", "{name} — Luminati 2.5D ピクセルアートエンジン", "{name} — Luminati 2.5D 像素艺术引擎", "{name} — Luminati 2.5D 픽셀 아트 엔진"],
  "error.load": ["Could not load {what}: {why}", "{what}を読み込めませんでした：{why}", "无法载入{what}：{why}", "{what} 불러오기 실패: {why}"],
  "error.campaign": ["campaign \"{name}\"", "キャンペーン「{name}」", "冒险“{name}”", "캠페인 \"{name}\""],
  "error.level": ["level \"{name}\"", "ステージ「{name}」", "关卡“{name}”", "레벨 \"{name}\""],
  "error.default": ["the {name} level", "ステージ「{name}」", "关卡“{name}”", "{name} 레벨"],
  "error.json": ["the level is not valid JSON ({why})", "ステージのJSONが正しくありません（{why}）", "关卡不是有效的 JSON（{why}）", "레벨의 JSON 형식이 올바르지 않습니다 ({why})"],
  "error.missing": ["{file} does not exist", "{file} が見つかりません", "找不到 {file}", "{file} 파일이 없습니다"],
  "error.unknown": ["Something went wrong — see the console.", "問題が発生しました。コンソールを確認してください。", "出错了，请查看控制台。", "문제가 발생했습니다. 콘솔을 확인하세요."],
  "error.play": ["Play {name}", "{name}を遊ぶ", "游玩{name}", "{name} 플레이"],
  "error.editor": ["Open the level editor", "レベルエディターを開く", "打开关卡编辑器", "레벨 편집기 열기"],
});
export default table;

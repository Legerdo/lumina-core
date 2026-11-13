/**
 * UI strings, namespace 'map' (docs/specs/I18N.md §2): the minimap and the world map. Owner: B-map
 * (docs/specs/PIXEL_UI.md §8). A core namespace: registered by the UI root (strings/index.js), so
 * `t('map.<key>')` works on every page with a UI.
 *
 * Keys are ids, not English; each language a table of key → string (`{var}` slots) or function.
 * The compass letter stays Latin in every language (I18N.md §2: key names and abbreviations), as
 * does each keycap; the legend's words follow the glossary (docs/specs/I18N_GLOSSARY.md §6:
 * 道標石 / 路标石 for the waystone, as in 四つ辻の道標石 / 十字路口的路标石). Region names, the map's
 * title and subtitle arrive translated from the game (PIXEL_UI.md §8.1); the world map only sets
 * them (in capitals in English: CJK has no case).
 */
import { defineStrings } from './define.js';

// Columns: English, Japanese, Simplified Chinese, Korean.
const table = defineStrings(['en', 'ja', 'zh', 'ko'], {
  /** the minimap's compass letter (Latin in every language) */
  "north": ["N", "N", "N", "N"],
  /** the world map's small tracked label, before the map's title */
  "title": ["World Map", "ワールドマップ", "世界地图", "세계 지도"],
  /** the legend's section heading */
  "legend": ["Legend", "凡例", "图例", "범례"],
  "legend.you": ["You", "現在地", "当前位置", "현재 위치"],
  "legend.villager": ["Villager", "村人", "村民", "마을 주민"],
  "legend.companion": ["Companion", "仲間", "同伴", "동료"],
  /** one row for the three small gems (signs, doors and wells): a list, the language's own separator */
  "legend.poi": ["Sign · door · well", "立て札・扉・井戸", "指示牌 · 门 · 水井", "이정표 · 문 · 우물"],
  "legend.campfire": ["Campfire", "焚き火", "篝火", "모닥불"],
  "legend.enemy": ["Enemy", "敵", "敌人", "적"],
  "legend.waystone": ["Waystone", "道標石", "路标石", "길잡이 돌"],
  "legend.chest": ["Chest", "宝箱", "宝箱", "상자"],
  "legend.building": ["Building", "建物", "建筑", "건물"],
  "legend.road": ["Road", "道", "道路", "길"],
  "legend.water": ["Water", "水辺", "水域", "물"],
  "legend.forest": ["Forest", "森", "森林", "숲"],
  /** the section heading over the region the player stands in (the region's name under it) */
  "here": ["You are in", "現在のエリア", "当前区域", "현재 지역"],
  /** the key hint's label after N, Tab and Esc */
  "close": ["Close", "閉じる", "关闭", "닫기"],
  /** the world map window's accessible name */
  "aria": ["World map", "ワールドマップ", "世界地图", "세계 지도"],
});
export default table;

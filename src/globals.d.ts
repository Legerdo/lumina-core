// Globals for the type check (tsconfig.json). Types only: nothing here reaches a bundle.
//
// The automation hooks (docs/specs/AUTOMATION_API.md) are typed next to the code that builds each
// object (the typedefs named below); the assignments there are checked against these members, so
// a hook added to or removed from an object without its typedef fails the check.

interface Window {
  // --- game page (game.html) -------------------------------------------------------------------

  /**
   * Game automation hooks (AUTOMATION_API.md §3): `GameHooks` above `Game._exposeGlobal`
   * (src/game/Game.js). Set at the end of `Game.init()`, deleted on dispose; `combat` on combat
   * levels only. Ready for play when `__game.state().mode === 'play'`.
   */
  __game?: import('./game/Game.js').GameHooks;
  /**
   * Boot, load and readiness info (AUTOMATION_API.md §4): `LuminatiHooks` above `exposeHook`
   * (src/main.js), merged at boot, after the level loaded and after warm-up — wait for `loadMs`.
   */
  __luminati?: import('./main.js').LuminatiHooks;
  /**
   * The running Engine (AUTOMATION_API.md §5), on every page that creates one when the URL has
   * `debug` or `autostart` (the Engine option `exposeGlobal` forces / suppresses it); deleted on
   * dispose.
   */
  __engine?: import('./engine/core/Engine.js').Engine;

  // --- editor page (editor.html) ---------------------------------------------------------------

  /**
   * Editor automation hooks (AUTOMATION_API.md §6): `EditorHooks` above the `EditorApp` class
   * (src/editor/EditorApp.js), whose constructor sets it.
   */
  __editor?: import('./editor/EditorApp.js').EditorHooks;

  /** sandbox/ui.js: the UI instance. */
  __ui?: import('./engine/ui/UI.js').UI;

  // --- platform --------------------------------------------------------------------------------

  /** Safari before 14.1. */
  webkitAudioContext?: typeof AudioContext;
}

/**
 * CSS Fonts 5 `size-adjust` as a FontFace descriptor (src/engine/ui/FontLoader.js: the Jersey
 * aliases of the CJK type stacks); TypeScript's DOM lib lacks it.
 */
interface FontFaceDescriptors {
  sizeAdjust?: string;
}



// Pure helpers for the touch long-press that shows a point's info (same as PC hover).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.StreetGoLongPress = factory();
}(typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  const LONG_PRESS_MS = 450;     // hold time before the info appears
  const MOVE_TOLERANCE_PX = 10;  // a finger moving this far is a pan / pinch, not a hold
  const RELEASE_HIDE_MS = 1200;  // the info stays this long after the finger lifts
  const CLICK_GUARD_MS = 600;    // a click this soon after a long press is not a move

  // Only touch and pen start a long press (mouse keeps its hover)
  function isLongPressPointer(pointerType) {
    return pointerType === 'touch' || pointerType === 'pen';
  }

  // true once the pointer has travelled `tolerance` px or more from where it went down
  function movedTooFar(start, cur, tolerance) {
    const tol = Number.isFinite(tolerance) ? tolerance : MOVE_TOLERANCE_PX;
    if (!start || !cur) return true;
    const dx = cur.x - start.x;
    const dy = cur.y - start.y;
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return true;
    return Math.hypot(dx, dy) >= tol;
  }

  return { LONG_PRESS_MS, MOVE_TOLERANCE_PX, RELEASE_HIDE_MS, CLICK_GUARD_MS, isLongPressPointer, movedTooFar };
}));

/**
 * A light tick for meaningful physical moments only (a card snapping home,
 * a sheet dismissing), fired on the same frame as the visual change.
 * Uses the Vibration API, so it works on Android and is a silent no-op elsewhere.
 */
export function tick() {
  if (typeof navigator === "undefined" || !("vibrate" in navigator)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  navigator.vibrate(8);
}

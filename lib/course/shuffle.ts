/**
 * Deterministic, seeded shuffle. Used to present order/categorize/build choices
 * scrambled WITHOUT spoiling the authored answer and WITHOUT causing an
 * SSR/client hydration mismatch (same seed -> same order on server and client).
 */
export function seededShuffle<T>(arr: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let state = h >>> 0;
  const rand = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // Guard against accidentally reproducing the original order.
  if (a.length > 1 && a.every((x, i) => x === arr[i])) {
    [a[0], a[1]] = [a[1], a[0]];
  }
  return a;
}

/**
 * Deterministic pseudo-random number generator (mulberry32).
 *
 * Returns a function producing floats in [0, 1), like Math.random(), but the
 * sequence is fully determined by `seed`. Use this instead of Math.random()
 * inside render / useMemo so components stay pure (react-hooks/purity) and
 * produce the same output on every render.
 */
export function createRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

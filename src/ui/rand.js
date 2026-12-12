/** Deterministic 0..1 noise from an index and a seed. */
export function jitter(i, seed) {
  const x = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// Small seeded random and noise helpers shared by every system.
let state = 12345;
export function seed(s) { state = (s >>> 0) || 1; }
export function rnd() { state ^= state << 13; state ^= state >>> 17; state ^= state << 5; return (state >>> 0) / 4294967296; }
export const rr = (a, b) => a + (b - a) * rnd();
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export function hash(x, y) { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
// value noise, -1..1
export function noise(x, y) {
  const X = Math.floor(x), Y = Math.floor(y); let u = x - X, v = y - Y; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10);
  const a = hash(X, Y), b = hash(X + 1, Y), c = hash(X, Y + 1), d = hash(X + 1, Y + 1);
  return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1;
}
export function fbm(x, y, o = 5, g = 0.5) { let a = 1, t = 0, n = 0; for (let i = 0; i < o; i++) { t += a * noise(x, y); n += a; a *= g; const q = x * 1.62 + y * 1.18; y = y * 1.62 - x * 1.18 + 7.3; x = q + 3.1; } return t / n; }
export function ridge(x, y, o = 5) { let a = 1, t = 0, n = 0; for (let i = 0; i < o; i++) { const r = 1 - Math.abs(noise(x, y)); t += a * r * r; n += a; a *= 0.5; const q = x * 1.62 + y * 1.18; y = y * 1.62 - x * 1.18 + 7.3; x = q + 3.1; } return t / n; }

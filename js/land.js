// How the land is made. The heavy work is compiled code (kernel_*.js, from land.c) and runs in helpers beside the page.
//   far land   a 3.2 km square rises while rivers cut into it, the way geologists model it
//   middle     the whole land read off every 2.5 m; it never changes, so what you see far away never moves
//   blocks     160 m of near land every 31 cm: water cuts gullies and drops silt, soil slides, slope and flow decide the materials
export const N = 513, CELL = .3125, HALF = 80, FN = 321, FC = 10, FH = 1600, MN = 1345, MC = 2.5, MH = 1680, MR = 48, NB = 21;
export const FORMS = {
  hills: { name: 'Hills', icon: 'M0 15C6 15 8 7 14 7S21 14 26 12S33 5 40 9' },
  valley: { name: 'Mountain valley', icon: 'M0 2L6 8L9 6L16 15H24L31 7L34 9L40 1' },
  canyon: { name: 'Canyon', icon: 'M0 4H9L11 9H14L16 18H24L26 10H29L31 4H40' },
  mesas: { name: 'Mesas', icon: 'M0 16H5L8 5H16L19 16H24L26 9H34L37 16H40' },
  cliffs: { name: 'Escarpment', icon: 'M0 4H17L19 13L25 16L40 18' },
  dunes: { name: 'Dunes', icon: 'M0 16C8 15 12 7 15 5L18 15C25 14 29 8 32 6L35 15L40 14' },
  river: { name: 'River valley', icon: 'M0 6C6 7 9 11 13 12L16 17H25L28 12C32 11 35 8 40 7' },
  volcano: { name: 'Volcano', icon: 'M0 18L6 15L14 4L17 8H23L26 4L34 15L40 18' },
  craters: { name: 'Craters', icon: 'M0 11H4L7 8L10 15H15L18 8L21 11L23 9L25 13H28L30 9L33 11H40' },
  plains: { name: 'Plains', icon: 'M0 13C10 12 16 14 24 13S34 12 40 13' }
};
const ORDER = Object.keys(FORMS), bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const soon = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('no answer')), ms))]); // never wait for ever
// newest instructions first, then plain compiled code, then the same program as ordinary JavaScript
async function open() {
  for (const k of ['simd', 'plain']) { try { const b = bytes((await import(`./kernel_${k}.js`)).default); if (!WebAssembly.validate(b)) continue; const { instance } = await soon(WebAssembly.instantiate(b, {}), 5000); return [instance.exports, k]; } catch { /* not allowed or not known here */ } }
  return [await import('./kernel_asm.js'), 'script'];
}
export class Kernel {
  ready() { return this.p ||= open().then(([X, k]) => { X._initialize?.(); this.X = X; this.kind = k; return this; }); }
  f(p, n) { return new Float32Array(this.X.memory.buffer, p, n); } b(p, n) { return new Uint8Array(this.X.memory.buffer, p, n); }
  start(o, far) { const X = this.X, r = o.rules; this.f(X.params(), 16).set([ORDER.indexOf(o.form), o.seed, o.tall, o.wear, o.phone ? 1 : 0, r.cliff, r.scree, r.stream, r.alt, r.outcrop, r.stones, o.strata[0], o.strata[2], o.grass]); X.setup(); if (far) { this.f(X.farP(), FN * FN).set(far.far); this.f(X.farSP(), FN * FN).set(far.farS); return {}; } X.farland(); return { far: this.f(X.farP(), FN * FN).slice(), farS: this.f(X.farSP(), FN * FN).slice() }; }
  mid(a, n) { const X = this.X; X.mid(a, n); return { a, n, h: this.f(X.midH(), n * MN).slice(), A: this.b(X.midA(), n * MN * 4).slice(), B: this.b(X.midB(), n * MN * 4).slice(), C: this.b(X.midC(), n * MN * 4).slice() }; }
  block(bx, bz) { const X = this.X, q = X.block(bx, bz), k = N * N, C = this.b(X.blkC(), k * 4).slice(), rock = new Uint8Array(k); for (let i = 0; i < k; i++) rock[i] = C[i * 4 + 3]; return { bx, bz, h: this.f(X.blkH(), k).slice(), A: this.b(X.blkA(), k * 4).slice(), B: this.b(X.blkB(), k * 4).slice(), C, rock, thin: this.b(X.blkT(), k).slice(), rocks: this.f(X.blkR(), q * 3).slice() }; }
  async run(m) { await this.ready(); return m.t === 'start' ? this.start(m.o, m.far) : m.t === 'mid' ? this.mid(m.a, m.n) : this.block(m.bx, m.bz); }
}

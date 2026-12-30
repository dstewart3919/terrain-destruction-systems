// The ground. A grid of columns, each holding solid earth with loose dirt on top:
//   base  height of solid ground          loose  thickness of broken dirt lying on it
//   orig  where the untouched surface was  (orig - base = how deep we have dug, which picks the layer you see)
//   kind  what the loose dirt is made of, 0 topsoil .. 1 broken rock     burn, grass  0..1
// Anything that pushes ground bodily moves base and orig together, so the turf rides along.
import { clamp, mix, smooth, noise, fbm, hash } from './noise.js';
export const N = 513, CELL = .3125, HALF = 80, TILE = 32, TN = 16;
const NN = N * N, SPAN = (N - 1) * CELL, INV = 1 / CELL;

export class Terrain {
  constructor() {
    for (const k of ['base', 'loose', 'orig', 'kind', 'burn', 'grass', 'h', 'bare']) this[k] = new Float32Array(NN); // bare: how much of the depth is natural rock showing, not digging
    this.A = new Uint8Array(NN * 4); this.B = new Uint8Array(NN * 4);
    this.dirty = new Uint8Array(TN * TN); this.act = new Uint8Array(TN * TN); this.jobs = []; this.fluids = []; this.falls = []; this.cur = 0; this.flip = 0; this.undoS = []; this.redoS = [];
    this.x0 = this.z0 = -HALF; this.mod = new Uint8Array(TN * TN); this.store = new Map(); this.G = null; // where the window lies, patches changed in it, every changed patch of the land, the ground outside the window
    this.edge = new Float32Array(NN); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) this.edge[j * N + i] = smooth(3, 18, Math.min(i, j, N - 1 - i, N - 1 - j));
  }
  // ---- the window ----
  // Only the ground around your last strike is worked on. The window moves in 10 m steps and is never seen; patches you have changed are kept for good.
  get cx() { return this.x0 + HALF; } get cz() { return this.z0 + HALF; }
  inside(x, z) { return x >= this.x0 && z >= this.z0 && x <= this.x0 + SPAN && z <= this.z0 + SPAN; }
  key(tx, ty) { return (Math.round(this.x0 / 10) + tx) + ',' + (Math.round(this.z0 / 10) + ty); }
  stash() { for (let t = 0; t < TN * TN; t++) { if (!this.mod[t]) continue; this.mod[t] = 0; const o = {}, tx = t % TN, ty = t / TN | 0, k = this.key(tx, ty); for (const n of ['base', 'loose', 'orig', 'kind', 'burn', 'grass']) { const f = n === 'base' || n === 'loose' || n === 'orig', d = o[n] = f ? new Float32Array(1024) : new Uint8Array(1024), a = this[n]; for (let j = 0; j < 32; j++) for (let i = 0, q = (ty * 32 + j) * N + tx * 32, m = j * 32; i < 32; i++) d[m + i] = f ? a[q + i] : a[q + i] * 255 + .5; } const A = o.A = new Uint8Array(4096), B = o.B = new Uint8Array(4096), h = o.h = new Float32Array(1024); for (let j = 0; j < 32; j++) { const q = (ty * 32 + j) * N + tx * 32; A.set(this.A.subarray(q * 4, (q + 32) * 4), j * 128); B.set(this.B.subarray(q * 4, (q + 32) * 4), j * 128); for (let i = 0; i < 32; i++) h[j * 32 + i] = this.base[q + i] + this.loose[q + i]; } this.store.set(k, o); } }
  // put the window over new ground: work still running moves along, or is finished if it would no longer fit
  slide(biome, cx, cz) {
    for (let q = 0; q < 10 && this.act.some(v => v); q++) this.slump(90000); // let what is still sliding come to rest
    const x0 = cx - HALF, z0 = cz - HALF, di = Math.round((this.x0 - x0) * INV), dj = Math.round((this.z0 - z0) * INV); for (let g = 0; g < 6; g++) { const bad = this.jobs.filter(J => J.i0 + di < 1 || J.j0 + dj < 1 || J.i1 + di > N - 2 || J.j1 + dj > N - 2); if (!bad.length) break; const keep = this.jobs.filter(J => !bad.includes(J)); this.jobs = bad; this.runJobs(1e3); this.jobs = keep.concat(this.jobs); }
    this.jobs = this.jobs.filter(J => J.i0 + di >= 1 && J.j0 + dj >= 1 && J.i1 + di <= N - 2 && J.j1 + dj <= N - 2); for (const J of this.jobs) { J.i0 += di; J.i1 += di; J.j0 += dj; J.j1 += dj; }
    this.flush(); this.stash(); const act = this.act.slice(), a = di / 32, b = dj / 32; this.act.fill(0); for (let y = 0; y < TN; y++) for (let x = 0; x < TN; x++) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < TN && Y < TN) this.act[Y * TN + X] = act[y * TN + x]; } this.x0 = x0; this.z0 = z0; this.lay(biome);
  }
  touched() { const o = new Set(); this.stash(); for (const k of this.store.keys()) { const [x, z] = k.split(',').map(Number); for (const a of [x, x - 1]) for (const b of [z, z - 1]) o.add(Math.floor((a + 8) / 16) + ',' + Math.floor((b + 8) / 16)); } return o; } // blocks that hold a change
  remark(bx, bz) { for (let t = 0; t < TN * TN; t++) if (this.mod[t]) { const x = Math.round(this.x0 / 10) + t % TN - (bx * 16 - 8), z = Math.round(this.z0 / 10) + (t / TN | 0) - (bz * 16 - 8); if (x >= 0 && z >= 0 && x <= 16 && z <= 16) this.dirty[t] = 1; } }
  fresh() { this.store.clear(); this.mod.fill(0); this.act.fill(0); this.jobs.length = this.fluids.length = this.undoS.length = this.redoS.length = 0; }
  // lay the materials over finished land (bare rock where it is steep, thin soil on the crests), then every change made here before
  lay(biome) {
    const { base, loose, orig, kind, burn, grass, bare, h } = this, st = biome.strata, S = N - 1; this.biome = biome; this.strata = st; const R = new Float32Array(256), G1 = new Float32Array(256), G2 = new Float32Array(256); for (let i = 0; i < 256; i++) { R[i] = smooth(.30, .55, i / 255); G1[i] = biome.grass * (1 - smooth(.1, .6, R[i])); G2[i] = 1 - smooth(.45, .95, i / 255) * .85; }
    loose.fill(0); burn.fill(0); kind.fill(.3); const I0 = Math.round(this.cx * INV), J0 = Math.round(this.cz * INV); for (const [b, c] of this.G.under(this.cx, this.cz)) { const B = this.G.blocks.get(b + ',' + c); if (!B?.h) continue; const u0 = Math.max(0, b * S - I0), u1 = Math.min(S, b * S + S - I0), v0 = Math.max(0, c * S - J0), v1 = Math.min(S, c * S + S - J0); for (let v = v0; v <= v1; v++) for (let u = u0, k = v * N + u, f = (v + J0 - c * S) * N + u + I0 - b * S; u <= u1; u++, k++, f++) { const r = R[B.rock[f]], y = base[k] = B.h[f], w = bare[k] = r * (st[2] + 1.1); orig[k] = y + w + (1 - r) * B.thin[f] / 255 * st[0] * .5; grass[k] = G1[B.rock[f]] * G2[B.thin[f]]; } }
    for (let ty = 0; ty <= TN; ty++) for (let tx = 0; tx <= TN; tx++) { const o = this.store.get(this.key(tx, ty)); if (!o) continue; const w = tx === TN ? 1 : 32, e = ty === TN ? 1 : 32; for (let j = 0; j < e; j++) for (let i = 0, q = (ty * 32 + j) * N + tx * 32, m = j * 32; i < w; i++, q++, m++) { base[q] = o.base[m]; loose[q] = o.loose[m]; orig[q] = o.orig[m]; kind[q] = o.kind[m] / 255; burn[q] = o.burn[m] / 255; grass[q] = o.grass[m] / 255; } }
    for (let k = 0; k < NN; k++) h[k] = base[k] + loose[k]; this.dirty.fill(0); // the graphics card holds all of this already
  }
  // ---- undo ----
  snap() { const q = a => { const o = new Uint8Array(NN); for (let i = 0; i < NN; i++) o[i] = a[i] * 255 + .5; return o; }; return { x0: this.x0, z0: this.z0, base: this.base.slice(), loose: this.loose.slice(), orig: this.orig.slice(), kind: q(this.kind), burn: q(this.burn), grass: q(this.grass) }; }
  save(max) { this.undoS.push(this.snap()); if (this.undoS.length > max) this.undoS.shift(); this.redoS.length = 0; }
  load(s) { this.base.set(s.base); this.loose.set(s.loose); this.orig.set(s.orig); for (const k of ['kind', 'burn', 'grass']) for (let i = 0; i < NN; i++) this[k][i] = s[k][i] / 255; this.jobs.length = 0; this.fluids.length = 0; this.dirty.fill(1); this.act.fill(0); for (let t = 0; t < TN * TN; t++) if (this.store.has(this.key(t % TN, t / TN | 0))) this.mod[t] = 1; }
  undo() { if (!this.undoS.length) return false; const s = this.undoS.pop(), r = this.snap(); r.more = s.chain; this.redoS.push(r); this.load(s); return true; }
  redo() { if (!this.redoS.length) return false; const s = this.redoS.pop(), u = this.snap(); u.chain = s.more; this.undoS.push(u); this.load(s); return true; }
  // ---- reading ----
  at(x, z, a, b) { let u = clamp((x - this.x0) * INV, 0, N - 1.001), v = clamp((z - this.z0) * INV, 0, N - 1.001); const i = u | 0, j = v | 0; u -= i; v -= j; const k = j * N + i; const p = a[k] * (1 - u) + a[k + 1] * u, q = a[k + N] * (1 - u) + a[k + N + 1] * u; let r = p + (q - p) * v; if (b) { const c = b[k] * (1 - u) + b[k + 1] * u, d = b[k + N] * (1 - u) + b[k + N + 1] * u; r += c + (d - c) * v; } return r; }
  height(x, z) { if (!this.inside(x, z)) { const o = this.store.get(Math.floor(x / 10) + ',' + Math.floor(z / 10)); return o ? o.h[Math.min(31, (z / 10 - Math.floor(z / 10)) * 32 | 0) * 32 + Math.min(31, (x / 10 - Math.floor(x / 10)) * 32 | 0)] : this.G ? this.G.height(x, z) : 0; } return this.at(x, z, this.base, this.loose); }
  normal(x, z, o) { const e = .35, a = this.height(x - e, z) - this.height(x + e, z), b = this.height(x, z - e) - this.height(x, z + e), l = 1 / Math.hypot(a, 2 * e, b); o.x = a * l; o.y = 2 * e * l; o.z = b * l; return o; }
  depth(x, z) { return this.at(x, z, this.orig) - this.at(x, z, this.base); }
  // ---- marking ----
  rect(x, z, r) { return [clamp(Math.floor((x - r - this.x0) * INV), 1, N - 2), clamp(Math.floor((z - r - this.z0) * INV), 1, N - 2), clamp(Math.ceil((x + r - this.x0) * INV), 1, N - 2), clamp(Math.ceil((z + r - this.z0) * INV), 1, N - 2)]; }
  touch(i0, j0, i1, j1, act = 14) { const a = Math.max(0, (i0 - 8) >> 5), b = Math.max(0, (j0 - 8) >> 5), c = Math.min(TN - 1, (i1 + 8) >> 5), d = Math.min(TN - 1, (j1 + 8) >> 5); for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) { const t = y * TN + x; this.dirty[t] = 1; this.mod[t] = 1; if (this.act[t] < act) this.act[t] = act; } }
  // take m metres off a column: loose dirt first, then solid ground
  cut(k, m) { const l = this.loose[k]; if (m <= l) { this.loose[k] = l - m; return; } this.loose[k] = 0; this.base[k] -= m - l; if (this.orig[k] - this.base[k] > .09) this.grass[k] = 0; }
  drop(x, z, vol, kind) { // a clod lands and becomes part of the ground
    if (!this.inside(x, z)) return;
    const r = clamp(Math.cbrt(vol) * 1.5, CELL * 1.1, 1.6), [i0, j0, i1, j1] = this.rect(x, z, r), H = vol / (r * r * 1.05); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = i * CELL + this.x0 - x, dz = j * CELL + this.z0 - z, q = 1 - (dx * dx + dz * dz) / (r * r); if (q <= 0) continue; const k = j * N + i, d = H * q * this.edge[k], l = this.loose[k]; this.loose[k] = l + d; this.kind[k] = (this.kind[k] * l + kind * d) / (l + d + 1e-6); }
    this.touch(i0, j0, i1, j1, 5);
  }
  // ---- timed changes ----
  // job: {i0,j0,i1,j1,dur, parts:[{to:'base'|'orig'|'loose'|'cut', d:Float32Array, f:t=>0..1}], delay?:Float32Array, end?}
  addJob(j) { j.t = 0; this.jobs.push(j); return j; }
  runJobs(dt) {
    for (let q = this.jobs.length - 1; q >= 0; q--) {
      const J = this.jobs[q], t0 = J.t, t1 = J.t += dt, W = J.i1 - J.i0 + 1; let live = false;
      for (const p of J.parts) {
        const arr = p.to === 'cut' ? null : this[p.to], d = p.d; let df = 0; if (!J.delay) { df = p.f(clamp(t1 / J.dur, 0, 1)) - p.f(clamp(t0 / J.dur, 0, 1)); if (df === 0) continue; }
        for (let j = J.j0; j <= J.j1; j++) for (let i = J.i0, k = j * N + i, m = (j - J.j0) * W; i <= J.i1; i++, k++, m++) {
          const v = d[m]; if (v === 0) continue; let g = df; if (J.delay) { const dl = J.delay[m]; if (t1 <= dl) continue; g = p.f(clamp((t1 - dl) / J.dur, 0, 1)) - p.f(clamp((t0 - dl) / J.dur, 0, 1)); if (g === 0) continue; }
          if (arr) arr[k] += v * g; else this.cut(k, v * g);
        }
      }
      live = t1 < J.dur + (J.maxDelay || 0); this.touch(J.i0, J.j0, J.i1, J.j1, live ? 2 : 22); if (!live) { for (let j = J.j0; j <= J.j1; j++) for (let k = j * N + J.i0; k <= j * N + J.i1; k++) if (this.loose[k] < 0) this.loose[k] = 0; this.jobs.splice(q, 1); if (J.end) J.end(); }
    }
    for (let q = this.fluids.length - 1; q >= 0; q--) { const f = this.fluids[q]; f.t -= dt; const [a, b, c, d] = this.rect(f.x, f.z, f.r); this.touch(a, b, c, d, 4); if (f.t <= 0) this.fluids.splice(q, 1); }
  }
  // Crater: bowl cut out, rim pushed up and turned outward, broken dirt thrown over it in rays
  crater(x, z, R, D, o = {}) {
    const E = R * 2.7, [i0, j0, i1, j1] = this.rect(x, z, E), W = i1 - i0 + 1, n = W * (j1 - j0 + 1), cut = new Float32Array(n), up = new Float32Array(n), lo = new Float32Array(n), dome = new Float32Array(n), hr = D * (o.rim ?? .46), s1 = hash(x * 91, z * 37) * 99, rock = smooth(this.strata[1], this.strata[2] + 2, D), peak = o.peak || 0, dir = o.dir;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const k = j * N + i, m = (j - j0) * W + i - i0; let dx = i * CELL + this.x0 - x, dz = j * CELL + this.z0 - z, r = Math.hypot(dx, dz); if (r > E) continue; const a = Math.atan2(dz, dx), ca = dx / (r + 1e-4), sa = dz / (r + 1e-4), e = this.edge[k];
      const wob = 1 + .13 * noise(ca * 1.6 + s1, sa * 1.6) + .055 * noise(ca * 5 + s1, sa * 5 + 9) + (dir ? .14 * (ca * dir[0] + sa * dir[1]) : 0), q = r / (R * wob), px = dx + x, pz = dz + z, lump = fbm(px * 1.1 / Math.sqrt(R * .22) + s1, pz * 1.1 / Math.sqrt(R * .22), 4, .6), fine = noise(px * 2.6 + s1, pz * 2.6);
      let c = 0; if (q < 1) { c = D * Math.pow(1 - q * q, .82) * (1 + .22 * lump) + .05 * fine; if (peak) c -= D * peak * Math.pow(Math.max(0, 1 - q * 3.1), 1.3) * (1 + .5 * lump); }
      const ray = .5 + .9 * smooth(-.35, .6, noise(ca * 6.5 + s1, sa * 6.5 + 3) + .45 * noise(ca * 17 + s1, sa * 17)), rm = q < 1.06 ? smooth(.70, 1.06, q) : Math.pow(1.06 / q, 3.3), fade = 1 - smooth(2, 2.7, q), dd = dir ? 1 + .8 * (ca * dir[0] + sa * dir[1]) : 1;
      cut[m] = Math.max(0, c) * e; up[m] = hr * .5 * rm * fade * (1 + .5 * lump) * e; lo[m] = Math.max(0, hr * .62 * rm * fade * (q > 1.1 ? ray : 1) * dd * (1 + .85 * lump + .35 * fine)) * e;
      dome[m] = D * .30 * Math.pow(Math.max(0, 1 - q / 1.25), 1.2) * (1 + .5 * lump) * e;
      if (q < 1.12 + .1 * lump) this.grass[k] *= smooth(.95, 1.25, q); else this.grass[k] *= 1 - .6 * ray * smooth(2.4, 1.1, q);
      const b = (o.burn ?? 1) * (1 - smooth(.25, 1.75 + .5 * lump, q)) * (.75 + .5 * lump); if (b > this.burn[k]) this.burn[k] = clamp(b, 0, 1);
      if (q < 2.7) this.kind[k] = mix(this.kind[k], clamp(rock * (1.15 - q * .32) + .25 * lump, 0, 1), .85);
    }
    const dur = o.dur ?? .28 + .035 * R, ease = t => 1 - Math.pow(1 - t, 3), late = t => { t = clamp((t - .12) / .88, 0, 1); return 1 - (1 - t) * (1 - t); }, hump = t => t < .16 ? Math.sin(t / .16 * 1.5708) : Math.max(0, 1 - (t - .16) / .2);
    return this.addJob({ i0, j0, i1, j1, dur, parts: [{ to: 'base', d: dome, f: hump }, { to: 'orig', d: dome, f: hump }, { to: 'cut', d: cut, f: t => ease(clamp((t - .06) / .94, 0, 1)) }, { to: 'base', d: up, f: ease }, { to: 'orig', d: up, f: ease }, { to: 'loose', d: lo, f: late }] });
  }
  // Generic bodily move: f(dx,dz,r,k) -> [base, orig, loose, cut]
  move(x, z, E, dur, fn, curve, o = {}) {
    const [i0, j0, i1, j1] = this.rect(x, z, E), W = i1 - i0 + 1, n = W * (j1 - j0 + 1), P = [0, 1, 2, 3].map(() => new Float32Array(n)), delay = o.delay ? new Float32Array(n) : null; let mx = 0;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const m = (j - j0) * W + i - i0, k = j * N + i, dx = i * CELL + this.x0 - x, dz = j * CELL + this.z0 - z, v = fn(dx, dz, Math.hypot(dx, dz), k); if (!v) continue; const e = this.edge[k]; for (let q = 0; q < 4; q++) P[q][m] = (v[q] || 0) * e; if (delay) { delay[m] = v[4] || 0; if (delay[m] > mx) mx = delay[m]; } }
    return this.addJob({ i0, j0, i1, j1, dur, delay, maxDelay: mx, end: o.end, parts: ['base', 'orig', 'loose', 'cut'].map((to, q) => ({ to, d: P[q], f: curve })).filter(p => p.d.some(v => v !== 0)) });
  }
  // ---- slumping: loose dirt slides past ~34 degrees, soil crumbles past ~57, rock past ~78 ----
  slump(budget) {
    const { base, loose, orig, kind, act, dirty, edge, fluids } = this, st = this.strata, tl = CELL * .68, ts = CELL * 1.55, tr = CELL * 4.4; this.falls.length = 0; let left = budget; this.flip ^= 1; const F = this.flip;
    for (let q = 0; q < TN * TN && left > 0; q++) {
      const t = (this.cur + q) % (TN * TN); if (!act[t]) continue; act[t]--; left -= TILE * TILE; const tx = t % TN, ty = t / TN | 0, i0 = Math.max(4, tx * TILE), i1 = Math.min(N - 6, tx * TILE + TILE - 1), j0 = Math.max(4, ty * TILE), j1 = Math.min(N - 6, ty * TILE + TILE - 1); let moved = 0, best = 0, bi = 0, solid = 0;
      let fl = null; for (const f of fluids) { const x = tx * TILE * CELL + this.x0 + 5, z = ty * TILE * CELL + this.z0 + 5; if (Math.hypot(x - f.x, z - f.z) < f.r + 8) fl = f; }
      for (let jj = j0; jj <= j1; jj++) { const j = F ? jj : j1 + j0 - jj; for (let ii = i0; ii <= i1; ii++) {
        const i = F ? ii : i1 + i0 - ii, k = j * N + i; let soft = 1; if (fl) { const d = Math.hypot(i * CELL + this.x0 - fl.x, j * CELL + this.z0 - fl.z) / fl.r; if (d < 1) soft = mix(fl.tan, 1, smooth(.6, 1, d)); }
        for (let n = 0; n < 4; n++) {
          const k2 = n === 0 ? k + 1 : n === 1 ? k + N : n === 2 ? k + N + 1 : k + N - 1, di = n > 1 ? 1.4142 : 1, dh = base[k] + loose[k] - base[k2] - loose[k2], ad = dh < 0 ? -dh : dh; if (ad < tl * di * soft) continue; const hi = dh > 0 ? k : k2, lw = dh > 0 ? k2 : k, L = loose[hi]; let m = 0, kd = kind[hi];
          if (L > .004) { m = Math.min(L, (ad - tl * di * soft) * (n > 1 ? .13 : .21)); loose[hi] = L - m; }
          else { const dp = orig[hi] - base[hi], lim = (dp > st[2] ? tr : dp > st[1] ? mix(ts, tr, .35) : ts) * di; if (ad <= lim) continue; m = (ad - lim) * (n > 1 ? .10 : .16); base[hi] -= m; kd = clamp(dp / (st[2] + 1.5), .1, 1); solid += m; if (dp > .2) this.grass[hi] = 0; }
          const b = loose[lw]; kind[lw] = (kind[lw] * b + kd * m) / (b + m + 1e-6); loose[lw] = b + m; moved += m; if (m > best) { best = m; bi = lw; }
        } } }
      if (moved > .06) { dirty[t] = 1; this.mod[t] = 1; const v = moved > .6 ? 10 : 4; act[t] = Math.max(act[t], v); if (tx) this.wake(t - 1, v); if (tx < TN - 1) this.wake(t + 1, v); if (ty) this.wake(t - TN, v); if (ty < TN - 1) this.wake(t + TN, v); if (moved > 1.2) this.falls.push({ x: (bi % N) * CELL + this.x0, z: (bi / N | 0) * CELL + this.z0, m: moved, best, solid }); }
      if (left <= 0) { this.cur = (t + 1) % (TN * TN); break; }
    }
  }
  wake(t, v) { this.dirty[t] = 1; this.mod[t] = 1; if (this.act[t] < v - 2) this.act[t] = v - 2; }
  // ---- brushes: one step of a held tool ----
  brush(type, x, z, R, str, dt, o) {
    const [i0, j0, i1, j1] = this.rect(x, z, R), { base, loose, orig, kind, burn, grass, edge } = this, d = str * dt, W = i1 - i0 + 1;
    if (type === 'twist' || type === 'smear' || type === 'pinch') { // drag columns sideways: read each from where it came
      const names = ['base', 'loose', 'orig', 'kind', 'burn', 'grass'], copy = names.map(n => { const c = new Float32Array(W * (j1 - j0 + 1)); for (let j = j0; j <= j1; j++) c.set(this[n].subarray(j * N + i0, j * N + i1 + 1), (j - j0) * W); return c; });
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const dx = i * CELL + this.x0 - x, dz = j * CELL + this.z0 - z, q = Math.hypot(dx, dz) / R; if (q >= 1) continue; const k = j * N + i, w = (1 - q * q) * (1 - q * q) * edge[k]; let sx = dx, sz = dz;
        if (type === 'twist') { const a = -d * .55 * w, c = Math.cos(a), s = Math.sin(a); sx = dx * c - dz * s; sz = dx * s + dz * c; } else if (type === 'pinch') { const f = 1 + d * .17 * w * smooth(0, .25, q); sx *= f; sz *= f; } else { sx -= o.dx * w; sz -= o.dz * w; }
        let u = clamp((sx + x - this.x0) * INV - i0, 0, W - 1.001), v = clamp((sz + z - this.z0) * INV - j0, 0, j1 - j0 - .001); const a = u | 0, b = v | 0, m = b * W + a; u -= a; v -= b; for (let n = 0; n < 6; n++) { const c = copy[n], p = c[m] + (c[m + 1] - c[m]) * u, r = c[m + W] + (c[m + W + 1] - c[m + W]) * u; this[names[n]][k] = p + (r - p) * v; }
      }
      return this.touch(i0, j0, i1, j1, 10);
    }
    let src = null; if (type === 'smooth') { src = [base, loose, orig].map(a => { const c = new Float32Array((W + 4) * (j1 - j0 + 5)); for (let j = -2; j <= j1 - j0 + 2; j++) for (let i = -2; i < W + 2; i++) c[(j + 2) * (W + 4) + i + 2] = a[clamp(j + j0, 0, N - 1) * N + clamp(i + i0, 0, N - 1)]; return c; }); }
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const px = i * CELL + this.x0, pz = j * CELL + this.z0, dx = px - x, dz = pz - z, q = Math.hypot(dx, dz) / R; if (q >= 1) continue; const k = j * N + i, w = (1 - q * q) * (1 - q * q) * edge[k], h = base[k] + loose[k];
      switch (type) {
        case 'raise': { const v = d * w * (1 + .3 * fbm(px * .35, pz * .35, 3)); base[k] += v; orig[k] += v; break; }
        case 'dig': this.cut(k, d * w * (1 + .5 * fbm(px * .8, pz * .8, 3))); break;
        case 'dump': { const v = d * Math.pow(w, 1.6) * (1 + .5 * noise(px * 2, pz * 2)), l = loose[k]; loose[k] = l + v; kind[k] = (kind[k] * l + (.3 + .3 * noise(px * .7, pz * .7)) * v) / (l + v + 1e-6); break; }
        case 'trench': { const a = Math.abs(o.nx * dx + o.nz * dz) / R, n = noise(px * 1.6, pz * 1.6); if (a < .42) this.cut(k, Math.min(d * w * 1.5, Math.max(0, h - (o.floor + (a / .42) ** 2 * R * .3)))); else if (h < o.floor + R * .95 && a < .9) { const v = d * w * .55 * (1 + .8 * n), l = loose[k]; loose[k] = l + v; kind[k] = (kind[k] * l + .25 * v) / (l + v + 1e-6); } break; }
        case 'smooth': { const S = W + 4, m = (j - j0 + 2) * S + i - i0 + 2, t = Math.min(1, d * w * .6), f = a => (a[m - 2] + a[m + 2] + a[m - 2 * S] + a[m + 2 * S] + a[m - 1] + a[m + 1] + a[m - S] + a[m + S]) * .125; const b = f(src[0]) - src[0][m]; base[k] += b * t; orig[k] += b * t; loose[k] += (f(src[1]) - src[1][m]) * t; break; }
        case 'flatten': { const v = (o.level - h) * Math.min(1, d * .5 * Math.min(1, w * 2.2)); if (v > 0) { base[k] += v; orig[k] += v; } else this.cut(k, -v); break; }
        case 'rough': { const v = d * w * .55 * (fbm(px * .55 + 40, pz * .55, 5, .62) + .1); base[k] += v; orig[k] += v; break; }
        case 'terrace': { const s = o.step, f = h / s - Math.floor(h / s), tgt = (Math.floor(h / s) + smooth(.36, .64, f)) * s, v = (tgt - h) * Math.min(1, d * w * .55); base[k] += v; orig[k] += v; break; }
        case 'spire': { let b = 9, id = 0; const u = px / (R * .24), v = pz / (R * .24), U = Math.floor(u), V = Math.floor(v); for (let y = -1; y < 2; y++) for (let e = -1; e < 2; e++) { const D = Math.hypot(U + e + .15 + .7 * hash(U + e, V + y) - u, V + y + .15 + .7 * hash(V + y + 50, U + e) - v) / (.45 + .5 * hash(U + e + 9, V + y)); if (D < b) { b = D; id = hash(U + e + 3, V + y + 8); } } const sp = Math.max(0, 1 - b) ** .8 * (.35 + .9 * id), g = d * w * sp * 2.6 * (1 + .25 * noise(px * 3, pz * 3)); if (g > 0) { base[k] += g; const want = base[k] + (this.strata[2] + 1.2) * Math.min(1, sp * 3); orig[k] = Math.max(orig[k] + g * .3, mix(orig[k], want, .35)); grass[k] *= 1 - Math.min(1, g * 6); if (loose[k] > 0) loose[k] *= .9; } break; }
        case 'grow': { const t = Math.min(1, d * w * .5), l = loose[k] * t; base[k] += l; loose[k] -= l; orig[k] += (base[k] - orig[k]) * t; if (loose[k] < .02 && orig[k] - base[k] < .15) { grass[k] = Math.min(this.biome.grass, grass[k] + t); } burn[k] *= 1 - t; break; }
      }
    }
    this.touch(i0, j0, i1, j1, type === 'grow' || type === 'smooth' ? 0 : 12);
  }
  // ---- rain: drops run downhill, cut gullies where they speed up and leave silt where they slow ----
  rain(x, z, R, count, power) {
    const { base, loose, orig, kind, grass, edge } = this; let a = 1e9, b = 1e9, c = 0, e = 0;
    for (let q = 0; q < count; q++) {
      const an = Math.random() * 6.283, rd = Math.pow(Math.random(), .72) * R; let u = clamp((x + Math.cos(an) * rd - this.x0) * INV, 6, N - 8), v = clamp((z + Math.sin(an) * rd - this.z0) * INV, 6, N - 8), dx = 0, dz = 0, sp = .1, wt = 1, sed = 0;
      for (let s = 0; s < 46; s++) {
        const i = u | 0, j = v | 0, k = j * N + i, fu = u - i, fv = v - j, h0 = base[k] + loose[k], h1 = base[k + 1] + loose[k + 1], h2 = base[k + N] + loose[k + N], h3 = base[k + N + 1] + loose[k + N + 1], gx = (h1 - h0) * (1 - fv) + (h3 - h2) * fv, gz = (h2 - h0) * (1 - fu) + (h3 - h1) * fu, h = (h0 * (1 - fu) + h1 * fu) * (1 - fv) + (h2 * (1 - fu) + h3 * fu) * fv;
        dx = dx * .35 - gx * .65; dz = dz * .35 - gz * .65; const l = Math.hypot(dx, dz); if (l < 1e-5) break; dx /= l; dz /= l; u += dx; v += dz; if (u < 5 || v < 5 || u > N - 7 || v > N - 7) break;
        const I = u | 0, J = v | 0, K = J * N + I, FU = u - I, FV = v - J, H = ((base[K] + loose[K]) * (1 - FU) + (base[K + 1] + loose[K + 1]) * FU) * (1 - FV) + ((base[K + N] + loose[K + N]) * (1 - FU) + (base[K + N + 1] + loose[K + N + 1]) * FU) * FV, dh = H - h, cap = Math.max(-dh, .0004) * sp * wt * 5.5;
        if (sed > cap || dh > 0) { const m = (dh > 0 ? Math.min(dh, sed) : (sed - cap) * .25) * edge[k]; sed -= m; const p = m * .25; for (const g of [k, k + 1, k + N, k + N + 1]) { loose[g] += p; kind[g] = mix(kind[g], .12, .08); } }
        else if (sp >= .3) { const m = Math.min((cap - sed) * .32, -dh * .5) * power * edge[k]; for (let y = -1; y < 2; y++) for (let g = -1; g < 2; g++) { const kk = k + y * N + g, w = (g ? .5 : 1) * (y ? .5 : 1) * .25, hard = loose[kk] > .01 ? 1 : orig[kk] - base[kk] > this.strata[2] ? .22 : grass[kk] > .3 ? (sp > .8 ? .4 : .02) : 1; this.cut(kk, m * w * hard); if (grass[kk] > 0 && sp > .8) grass[kk] = Math.max(0, grass[kk] - m * w * 6); sed += m * w * hard; } }
        sp = Math.sqrt(Math.max(0, sp * sp * .64 - dh * 3)); wt *= .975; if (I < a) a = I; if (I > c) c = I; if (J < b) b = J; if (J > e) e = J;
      }
    }
    if (c) this.touch(a, b, c, e, 1);
  }
  // ---- pictures for the graphics card ----
  rim(i, j) { // slope and shade at the window's rim, with the ground beyond it
    const h = this.h, v = (a, b) => a >= 0 && b >= 0 && a < N && b < N ? h[b * N + a] : this.height(a * CELL + this.x0, b * CELL + this.z0), r = d => (v(i - d, j) + v(i + d, j) + v(i, j - d) + v(i, j + d)) * .25 - h[j * N + i], c1 = r(3), c2 = r(8); return [(v(i - 1, j) - v(i + 1, j)) * INV * .5, (v(i, j - 1) - v(i, j + 1)) * INV * .5, 1 - (c1 > 0 ? c1 * .55 : c1 * .12) - (c2 > 0 ? c2 * .17 : c2 * .02)];
  }
  derive(t) {
    const tx = t % TN, ty = t / TN | 0, i0 = tx * TILE, j0 = ty * TILE, i1 = tx === TN - 1 ? N - 1 : i0 + TILE - 1, j1 = ty === TN - 1 ? N - 1 : j0 + TILE - 1, { h, A, B, base, loose, orig, kind, burn, grass } = this, s = INV * .5;
    for (let j = j0; j <= j1; j++) { const jm = j > 0 ? -N : 0, jp = j < N - 1 ? N : 0, j3 = Math.max(0, j - 3) * N, J3 = Math.min(N - 1, j + 3) * N, j8 = Math.max(0, j - 8) * N, J8 = Math.min(N - 1, j + 8) * N; for (let i = i0; i <= i1; i++) {
      const k = j * N + i, o = k * 4, im = i > 0 ? k - 1 : k, ip = i < N - 1 ? k + 1 : k, i3 = Math.max(0, i - 3), I3 = Math.min(N - 1, i + 3), i8 = Math.max(0, i - 8), I8 = Math.min(N - 1, i + 8), y = h[k], rim = i < 8 || j < 8 || i > N - 9 || j > N - 9 ? this.rim(i, j) : null, nx = rim ? rim[0] : (h[im] - h[ip]) * s, nz = rim ? rim[1] : (h[k + jm] - h[k + jp]) * s, l = 1 / Math.sqrt(1 + nx * nx + nz * nz);
      const c1 = (h[j * N + i3] + h[j * N + I3] + h[j3 + i] + h[J3 + i]) * .25 - y, c2 = (h[j * N + i8] + h[j * N + I8] + h[j8 + i] + h[J8 + i]) * .25 - y; let ao = rim ? rim[2] : 1 - (c1 > 0 ? c1 * .55 : c1 * .12) - (c2 > 0 ? c2 * .17 : c2 * .02);
      A[o] = 127.5 + nx * l * 127; A[o + 1] = 127.5 + nz * l * 127; A[o + 2] = (ao < .22 ? .22 : ao > 1.1 ? 1.1 : ao) * 231; A[o + 3] = kind[k] * 255;
      const d = orig[k] - base[k] - this.bare[k], lo = loose[k]; B[o] = d > 0 ? Math.sqrt(d > 16 ? 1 : d * .0625) * 255 : 0; B[o + 1] = lo > 0 ? Math.sqrt(lo > 1.2 ? 1 : lo / 1.2) * 255 : 0; B[o + 2] = burn[k] * 255; B[o + 3] = grass[k] * 255;
    } }
  }
  // update h and pictures for every changed tile, handing merged rectangles to the graphics card
  flush() {
    const { dirty, h, base, loose } = this; let any = false;
    for (let t = 0; t < TN * TN; t++) if (dirty[t]) { any = true; const i0 = (t % TN) * TILE, j0 = (t / TN | 0) * TILE, i1 = i0 + TILE + (t % TN === TN - 1 ? 1 : 0), j1 = j0 + TILE + ((t / TN | 0) === TN - 1 ? 1 : 0); for (let j = j0; j < j1; j++) for (let k = j * N + i0, e = j * N + i1; k < e; k++) h[k] = base[k] + loose[k]; }
    if (!any) return false;
    for (let t = 0; t < TN * TN; t++) if (dirty[t]) this.derive(t);
    for (let y = 0; y < TN; y++) for (let x = 0; x < TN; x++) { if (!dirty[y * TN + x]) continue; let e = x; while (e < TN && dirty[y * TN + e]) e++; let y2 = y + 1; for (; y2 < TN; y2++) { let ok = true; for (let q = x; q < e; q++) if (!dirty[y2 * TN + q]) { ok = false; break; } if (!ok) break; } for (let b = y; b < y2; b++) for (let q = x; q < e; q++) dirty[b * TN + q] = 0; this.G.write(x * TILE, y * TILE, (e - x) * TILE + (e === TN ? 1 : 0), (y2 - y) * TILE + (y2 === TN ? 1 : 0)); }
    return true;
  }
}

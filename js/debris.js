// Everything that flies: solid pieces (rocks, clods, turf slabs), grit, and puffs of dust, smoke and fire.
import * as THREE from 'three';
import { rnd, rr, clamp, mix, smooth, noise } from './noise.js';

function rockGeo(detail, cuts, rough, sd) { // a ball cut by flat planes, then roughened
  const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, P = []; for (let i = 0; i < cuts; i++) { const a = i * 2.39996 + noise(i * 3.1 + sd, 1) * .9, b = clamp(1 - (i + .5) / cuts * 2 + noise(i * 7.7, sd) * .35, -1, 1); const s = Math.sqrt(1 - clamp(b, -1, 1) ** 2); P.push([Math.cos(a) * s, clamp(b, -1, 1), Math.sin(a) * s, .58 + .24 * (noise(i * 5.3, sd + 9) * .5 + .5) + (i % 3 ? 0 : .10)]); }
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = 1; for (const c of P) { const d = x * c[0] + y * c[1] + z * c[2]; if (d > .05) r = Math.min(r, c[3] / d); } r *= 1 + rough * noise(x * 3.1 + sd, y * 3.1 + z * 2.3) + rough * .5 * noise(x * 7 + sd, z * 7 + y * 5); p.setXYZ(i, x * r, y * r, z * r); }
  g.deleteAttribute('uv'); g.computeVertexNormals(); return g;
}
function slabGeo(sd) { // a torn piece of turf: ragged outline, grass on top, soil and roots below
  const n = 11, top = [], bot = [], v = [], t = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, r = .74 + .34 * noise(i * 2.7 + sd, 4); top.push([Math.cos(a) * r, .15 + .05 * noise(i, sd), Math.sin(a) * r]); bot.push([Math.cos(a) * r * .72, -.30 - .2 * Math.abs(noise(i * 3, sd)), Math.sin(a) * r * .72]); } const c = [0, .2, 0], b = [.05, -.56, 0];
  const f = (a, d, e, k) => { v.push(...a, ...d, ...e); t.push(k, k, k); }; for (let i = 0; i < n; i++) { const j = (i + 1) % n; f(c, top[j], top[i], 1); f(top[i], top[j], bot[i], 0); f(top[j], bot[j], bot[i], 0); f(b, bot[i], bot[j], 0); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('aTop', new THREE.Float32BufferAttribute(t, 1)); g.computeVertexNormals(); return g;
}
const inst = (base, attrs, n) => { const g = new THREE.InstancedBufferGeometry(); g.index = base.index; for (const k in base.attributes) g.setAttribute(k, base.attributes[k]); const out = {}; for (const [k, s] of attrs) { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * s), s); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); out[k] = a; } g.instanceCount = 0; return [g, out]; };
const FREE = 0, FLY = 1, REST = 2, V = { x: 0, y: 1, z: 0 };

class Pool {
  constructor(type, geo, n) { this.type = type; this.n = n; this.next = 0; this.top = 0; const [g, a] = inst(geo, [['iP', 4], ['iQ', 4], ['iS', 4], ['iC', 4]], n); this.geo = g; this.a = a; this.P = a.iP.array; this.Q = a.iQ.array; this.S = a.iS.array; this.C = a.iC.array; this.st = new Uint8Array(n); this.v = new Float32Array(n * 3); this.w = new Float32Array(n * 3); this.t = new Float32Array(n); this.sit = new Float32Array(n); this.tilt = new Float32Array(n * 3); this.changed = false; }
}
export class Bodies {
  constructor(T, scale, fx) {
    this.T = T; this.fx = fx; const s = n => Math.round(n * scale), G = (t, geos, n) => geos.map(g => new Pool(t, g, n)); // pieces per shape
    this.big = G('rock', [rockGeo(4, 13, .035, 1.3), rockGeo(4, 17, .04, 5.1), rockGeo(4, 11, .03, 8.7)], s(70));
    this.med = G('rock', [rockGeo(1, 9, .07, 2.2), rockGeo(1, 12, .08, 6.4), rockGeo(1, 8, .06, 9.9)], s(420));
    this.clod = G('clod', [rockGeo(1, 3, .16, 3.3), rockGeo(1, 4, .2, 7.2)], s(480)); this.slab = G('slab', [slabGeo(1.1), slabGeo(4.7)], s(90));
    this.natB = G('rock', [rockGeo(2, 13, .05, 1.3), rockGeo(2, 17, .055, 5.1), rockGeo(2, 11, .045, 8.7)], s(210)); this.natM = G('rock', [rockGeo(1, 9, .07, 4.2), rockGeo(1, 12, .08, 7.4), rockGeo(1, 8, .06, 3.9)], s(560)); for (const p of [...this.natB, ...this.natM]) p.id = new Array(p.n).fill(null); this.gone = new Set(); // stones that belong to the land, and those you have moved
    this.pools = [...this.big, ...this.med, ...this.clod, ...this.slab, ...this.natB, ...this.natM]; this.nBig = this.big.length * this.big[0].n;
  }
  add(type, x, y, z, vx, vy, vz, r, o = {}) {
    const set = type === 'rock' ? (r > .34 ? this.big : this.med) : this[type], p = set[(rnd() * set.length) | 0]; let i = p.next; for (let q = 0; q < 24 && p.st[(i + q) % p.n]; q++) if (!p.st[(i + q + 1) % p.n]) { i = (i + q + 1) % p.n; break; } p.next = (i + 1) % p.n; if (i >= p.top) p.top = i + 1;
    p.st[i] = FLY; p.t[i] = 0; p.sit[i] = 0; const a = i * 4, b = i * 3; p.P[a] = x; p.P[a + 1] = y; p.P[a + 2] = z; p.P[a + 3] = r; p.v[b] = vx; p.v[b + 1] = vy; p.v[b + 2] = vz;
    const sp = o.spin ?? Math.min(14, Math.hypot(vx, vy, vz) * .55 / Math.max(.35, r * 2)); for (let k = 0; k < 3; k++) p.w[b + k] = rr(-sp, sp);
    if (o.flat) { p.Q[a] = p.Q[a + 1] = p.Q[a + 2] = 0; p.Q[a + 3] = 1; const h = rr(0, 6.28); p.Q[a + 1] = Math.sin(h); p.Q[a + 3] = Math.cos(h); } else { let x = rr(-1, 1), y = rr(-1, 1), z = rr(-1, 1), w = rr(-1, 1), l = 1 / Math.hypot(x, y, z, w); p.Q[a] = x * l; p.Q[a + 1] = y * l; p.Q[a + 2] = z * l; p.Q[a + 3] = w * l; }
    p.S[a] = rr(.8, 1.4); p.S[a + 1] = type === 'slab' ? rr(.8, 1.3) : rr(.6, 1.05); p.S[a + 2] = rr(.75, 1.2); p.S[a + 3] = rnd(); p.C[a] = o.dirt ?? rnd(); p.C[a + 1] = o.heat || 0; p.C[a + 2] = o.burn || 0; p.C[a + 3] = -99; p.tilt[b] = o.tx || 0; p.tilt[b + 1] = o.tz || 0; p.tilt[b + 2] = o.fuse || 0; p.changed = true;
  }
  // stones of a block come with it and go with it, unless you have moved them
  sow(b, now, old) { const T = this.T; for (let i = 0; i < b.rocks.length; i += 3) { const x = b.rocks[i], z = b.rocks[i + 1], r = b.rocks[i + 2], id = b.k + ':' + i; if (this.gone.has(id)) continue; const set = r > .34 ? this.natB : this.natM, p = set[i / 3 % set.length]; let k = -1; for (let q = 0; q < p.n; q++) if (!p.st[q]) { k = q; break; } if (k < 0) continue; if (k >= p.top) p.top = k + 1; const a = k * 4, R = n => { const v = Math.sin(x * 12.99 + z * 78.23 + n * 37.7) * 43758.5; return v - Math.floor(v); }; let q = [R(1) - .5, R(2) - .5, R(3) - .5, R(4) - .5]; const l = 1 / Math.hypot(...q); q = q.map(v => v * l); const sit = r * (.18 + .3 * R(5)); p.st[k] = REST; p.t[k] = 9; p.sit[k] = sit; p.id[k] = id; p.P[a] = x; p.P[a + 1] = T.height(x, z) + sit; p.P[a + 2] = z; p.P[a + 3] = r; for (let n = 0; n < 4; n++) p.Q[a + n] = q[n]; p.S[a] = .8 + .6 * R(6); p.S[a + 1] = .6 + .45 * R(7); p.S[a + 2] = .75 + .45 * R(8); p.S[a + 3] = R(9); p.C[a] = .1 + .45 * R(10); p.C[a + 1] = p.C[a + 2] = 0; p.C[a + 3] = old ? -99 : now; p.changed = true; } }
  reap(b) { const k = b.k + ':'; for (const p of [...this.natB, ...this.natM]) for (let i = 0; i < p.top; i++) if (p.id[i] && p.id[i].startsWith(k)) { p.id[i] = null; p.st[i] = FREE; p.P[i * 4 + 3] = 0; p.changed = true; } }
  own(p, i) { if (p.id && p.id[i]) { this.gone.add(p.id[i]); p.id[i] = null; } } // moved: it is debris now
  clear() { for (const p of this.pools) { p.id?.fill(null); p.st.fill(0); p.P.fill(0); p.top = p.next = 0; p.changed = true; } }
  count() { let n = 0; for (const p of this.pools) for (let i = 0; i < p.top; i++) if (p.st[i]) n++; return n; }
  flush() { for (const p of this.pools) if (p.changed) { p.geo.instanceCount = p.top; for (const k in p.a) { const at = p.a[k]; at.clearUpdateRanges(); at.addUpdateRange(0, p.top * 4); at.needsUpdate = true; } p.changed = false; } } // hand the new places to the graphics card, also while time stands still
  // shove everything near a blast
  blast(x, y, z, R, pow) { for (const p of this.pools) for (let i = 0; i < p.top; i++) { if (!p.st[i]) continue; const a = i * 4, dx = p.P[a] - x, dy = p.P[a + 1] - y + R * .35, dz = p.P[a + 2] - z, d = Math.hypot(dx, dy, dz) + .1; if (d > R * 2.4) continue; const r = p.P[a + 3], k = pow * Math.pow(1 - d / (R * 2.4), 1.5) / (1 + r * 1.6), b = i * 3; p.v[b] += dx / d * k; p.v[b + 1] += Math.abs(dy / d) * k + k * .35; p.v[b + 2] += dz / d * k; for (let q = 0; q < 3; q++) p.w[b + q] += rr(-6, 6) * k * .1; this.own(p, i); p.st[i] = FLY; p.t[i] = 0; p.tilt[b] = p.tilt[b + 1] = 0; if (d < R) p.C[a + 2] = Math.min(1, p.C[a + 2] + .35); p.changed = true; } }
  jolt(x, z, R, k) { for (const p of this.pools) for (let i = 0; i < p.top; i++) if (p.st[i] === REST) { const a = i * 4, d = Math.hypot(p.P[a] - x, p.P[a + 2] - z); if (d < R && rnd() < .5) { const b = i * 3; this.own(p, i); p.st[i] = FLY; p.t[i] = 0; p.v[b] = rr(-.4, .4) * k; p.v[b + 1] = rr(.3, 1) * k; p.v[b + 2] = rr(-.4, .4) * k; for (let q = 0; q < 3; q++) p.w[b + q] = rr(-3, 3); p.changed = true; } } }
  step(dt, g, air) {
    const T = this.T, sub = Math.max(1, Math.ceil(dt / .0125)), h = dt / sub;
    for (const p of this.pools) { const { P, Q, C, v, w, st, t } = p, clod = p.type === 'clod', slab = p.type === 'slab'; let any = false;
      for (let i = 0; i < p.top; i++) {
        const s = st[i]; if (!s) continue; const a = i * 4, b = i * 3, r = P[a + 3]; if (C[a + 1] > 0) { C[a + 1] = Math.max(0, C[a + 1] - dt * .22); any = true; }
        if (s === REST) { if (!T.inside(P[a], P[a + 2])) continue; const gb = T.at(P[a], P[a + 2], T.base), gl = T.at(P[a], P[a + 2], T.loose), top = gb + gl, y = P[a + 1] - p.sit[i]; // buried by dirt, carried by the ground, or left hanging
          if (top < y - .05) { this.own(p, i); st[i] = FLY; t[i] = 0; } else if (gb > y + .02) { P[a + 1] = gb + p.sit[i]; any = true; } if (top > P[a + 1] + r * 1.3 && top - P[a + 1] > .5) { this.own(p, i); st[i] = FREE; P[a + 3] = 0; any = true; } continue; }
        any = true; t[i] += dt; const kd = air * (clod ? .16 : slab ? .22 : .05) / Math.max(.12, r);
        for (let q = 0; q < sub; q++) {
          const sp = Math.hypot(v[b], v[b + 1], v[b + 2]), dr = 1 / (1 + kd * sp * h * .12); v[b] *= dr; v[b + 1] = v[b + 1] * dr - g * h; v[b + 2] *= dr; P[a] += v[b] * h; P[a + 1] += v[b + 1] * h; P[a + 2] += v[b + 2] * h;
          if (Math.abs(P[a]) > 1590 || Math.abs(P[a + 2]) > 1590) { st[i] = FREE; P[a + 3] = 0; break; }
          const c = r * (slab ? .24 : .62), gy = T.height(P[a], P[a + 2]), pen = gy + c - P[a + 1]; if (pen <= 0) continue; T.normal(P[a], P[a + 2], V); const vn = v[b] * V.x + v[b + 1] * V.y + v[b + 2] * V.z;
          if (vn < 0) {
            const hit = -vn; if (clod && hit > 2.2 + r * 2 && t[i] > .15) { this.burst(p, i, hit); break; } // dirt breaks up and joins the ground
            if (p.type === 'rock' && r > .42 && hit > 15 && rnd() < .45) { this.split(p, i, hit); break; }
            if (hit > 4 && r > .16) this.fx.puff(P[a], gy + r * .3, P[a + 2], { n: r > .5 ? 3 : 1, size: r * 1.6 + .25, v: hit * .12, life: 1.4, alpha: .34 });
            const e = slab ? .08 : hit < 1.2 ? 0 : .24, mu = slab ? .75 : .42, tx = v[b] - vn * V.x, ty = v[b + 1] - vn * V.y, tz = v[b + 2] - vn * V.z, tl = Math.hypot(tx, ty, tz), fr = Math.max(0, 1 - mu * (1 + e) * hit / (tl + 1e-5)); const kk = slab ? fr : Math.max(fr, hit < 1 ? .985 : .72);
            v[b] = tx * kk - e * vn * V.x; v[b + 1] = ty * kk - e * vn * V.y; v[b + 2] = tz * kk - e * vn * V.z;
            const iw = slab ? 0 : 1 / Math.max(.05, r * .8); const f = slab ? .5 : .35; w[b] = mix(w[b], (V.y * v[b + 2] - V.z * v[b + 1]) * iw, f); w[b + 1] = mix(w[b + 1], (V.z * v[b] - V.x * v[b + 2]) * iw, f); w[b + 2] = mix(w[b + 2], (V.x * v[b + 1] - V.y * v[b]) * iw, f);
          }
          P[a + 1] = gy + c; const roll = V.y < .84 ? .25 : 2.6 * (.5 + .5 / (r + .3)), dm = 1 / (1 + (slab ? 7 : roll) * h); v[b] *= dm; v[b + 2] *= dm; w[b] *= dm; w[b + 1] *= dm; w[b + 2] *= dm;
          if (slab) this.lay(p, i, h);
          if (t[i] > .5 && Math.hypot(v[b], v[b + 1], v[b + 2]) < .42 && V.y > .62) { p.w[b] = p.w[b + 1] = p.w[b + 2] = 0; p.sit[i] = r * (slab ? rr(.12, .24) : rr(.18, .5)); P[a + 1] = gy + p.sit[i]; st[i] = REST; break; }
        }
        if (st[i] !== FLY) continue; const wx = w[b] * dt * .5, wy = w[b + 1] * dt * .5, wz = w[b + 2] * dt * .5, x = Q[a], y = Q[a + 1], z = Q[a + 2], W = Q[a + 3]; let nx = x + wx * W + wy * z - wz * y, ny = y + wy * W + wz * x - wx * z, nz = z + wz * W + wx * y - wy * x, nw = W - wx * x - wy * y - wz * z; const l = 1 / Math.hypot(nx, ny, nz, nw); Q[a] = nx * l; Q[a + 1] = ny * l; Q[a + 2] = nz * l; Q[a + 3] = nw * l;
        if (clod && air && t[i] < 1.6 && rnd() < dt * 5 && r > .1) this.fx.puff(P[a], P[a + 1], P[a + 2], { n: 1, size: r * 1.5, v: .3, life: 1.1, alpha: .25, vx: v[b] * .3, vy: v[b + 1] * .3, vz: v[b + 2] * .3 });
      }
      while (p.top && !st[p.top - 1]) p.top--; if (any) p.changed = true;
    }
    this.collide();
  }
  lay(p, i, h) { // a slab turns to lie on the ground, leaning the way it was thrown
    const a = i * 4, b = i * 3, Q = p.Q, x = Q[a], y = Q[a + 1], z = Q[a + 2], w = Q[a + 3], ux = 2 * (x * y - w * z), uy = 1 - 2 * (x * x + z * z), uz = 2 * (y * z + w * x), s = uy < -.2 ? -1 : 1; let tx = V.x * s + p.tilt[b], ty = V.y * s, tz = V.z * s + p.tilt[b + 1]; const l = 1 / Math.hypot(tx, ty, tz); tx *= l; ty *= l; tz *= l; const k = 9; p.w[b] = mix(p.w[b], (uy * tz - uz * ty) * k, .4); p.w[b + 1] *= .8; p.w[b + 1] += .4 * (uz * tx - ux * tz) * k; p.w[b + 2] = mix(p.w[b + 2], (ux * ty - uy * tx) * k, .4);
  }
  burst(p, i, hit) { const a = i * 4, r = p.P[a + 3], x = p.P[a], z = p.P[a + 2], y = this.T.height(x, z); this.T.drop(x, z, r * r * r * 5.5, .15 + .5 * p.C[a]); this.fx.grit(x, y + r * .4, z, Math.min(16, 3 + r * 26 | 0), hit * .22, .5, r * .26); if (rnd() < .5) this.fx.puff(x, y + r * .5, z, { n: 1, size: r * 2.4 + .2, v: hit * .10, life: 1.8, alpha: .34 }); if (r > .2) for (let q = 0; q < 2; q++) this.add('clod', x, y + r, z, rr(-1, 1) * hit * .16, rr(.5, 1) * hit * .13, rr(-1, 1) * hit * .16, r * rr(.3, .5), { dirt: p.C[a] }); p.st[i] = FREE; p.P[a + 3] = 0; }
  split(p, i, hit) { const a = i * 4, b = i * 3, r = p.P[a + 3], n = 3 + rnd() * 3 | 0; this.fx.puff(p.P[a], p.P[a + 1], p.P[a + 2], { n: 5, size: r * 2.2, v: 2.5, life: 2, alpha: .5 }); this.fx.grit(p.P[a], p.P[a + 1], p.P[a + 2], 26, hit * .3, .9, .05, .9); for (let q = 0; q < n; q++) this.add('rock', p.P[a] + rr(-.4, .4) * r, p.P[a + 1] + r * .3, p.P[a + 2] + rr(-.4, .4) * r, p.v[b] * .4 + rr(-3, 3), hit * rr(.10, .25), p.v[b + 2] * .4 + rr(-3, 3), r * rr(.35, .62), { dirt: 0, burn: p.C[a + 2] }); p.st[i] = FREE; p.P[a + 3] = 0; this.fx.sound('crack', p.P[a], p.P[a + 2], .5); }
  collide() { // big rocks push each other apart, so they pile instead of overlapping
    for (let A = 0; A < this.big.length; A++) { const p = this.big[A]; for (let i = 0; i < p.top; i++) { if (p.st[i] !== FLY) continue; const a = i * 4, r = p.P[a + 3]; for (const q of this.big) for (let j = 0; j < q.top; j++) { if (!q.st[j] || (q === p && i === j)) continue; const c = j * 4, dx = p.P[a] - q.P[c], dy = p.P[a + 1] - q.P[c + 1], dz = p.P[a + 2] - q.P[c + 2], m = (r + q.P[c + 3]) * .72, d2 = dx * dx + dy * dy + dz * dz; if (d2 >= m * m || d2 < 1e-6) continue; const d = Math.sqrt(d2), k = (m - d) / d * .5; p.P[a] += dx * k; p.P[a + 1] += dy * k; p.P[a + 2] += dz * k; const b = i * 3, vn = (p.v[b] * dx + p.v[b + 1] * dy + p.v[b + 2] * dz) / d2; if (vn < 0) { p.v[b] -= 1.15 * vn * dx; p.v[b + 1] -= 1.15 * vn * dy; p.v[b + 2] -= 1.15 * vn * dz; } } } }
  }
}

// Grit: written once at launch, flown by the graphics card
export class Grit {
  constructor(T, n) { this.T = T; this.n = n; this.i = 0; const q = new THREE.PlaneGeometry(2, 2); q.deleteAttribute('normal'); q.deleteAttribute('uv'); const [g, a] = inst(q, [['iA', 4], ['iB', 4], ['iD', 4]], n); this.geo = g; this.a = a; this.lo = n; this.hi = 0; this.max = 0; for (let i = 0; i < n; i++) a.iA.array[i * 4 + 3] = -1e6; }
  add(x, y, z, vx, vy, vz, size, now, g, air, tone, life = rr(3.5, 7)) {
    const i = this.i; this.i = (i + 1) % this.n; const o = i * 4, A = this.a.iA.array, B = this.a.iB.array, D = this.a.iD.array, k = air ? .22 + .012 / size : .004; // time to land, by marching the same curve the shader draws
    let t = 0, hit = 9; const G = -g / k; for (let s = 0; s < 40; s++) { t += .12 + t * .05; const e = (1 - Math.exp(-k * t)) / k, py = y + (vy - G) * e + G * t; if (py < this.T.height(x + vx * e, z + vz * e)) { hit = t; break; } if (t > 11) break; }
    A[o] = x; A[o + 1] = y; A[o + 2] = z; A[o + 3] = now; B[o] = vx; B[o + 1] = vy; B[o + 2] = vz; B[o + 3] = size; D[o] = Math.max(life, hit + 1.5); D[o + 1] = k; D[o + 2] = hit; D[o + 3] = tone; if (i < this.lo) this.lo = i; if (i >= this.hi) this.hi = i + 1; if (i >= this.max) this.max = i + 1;
  }
  flush() { if (this.hi <= this.lo) return; for (const k in this.a) { const a = this.a[k]; a.clearUpdateRanges(); a.addUpdateRange(this.lo * 4, (this.hi - this.lo) * 4); a.needsUpdate = true; } this.geo.instanceCount = this.max; this.lo = this.n; this.hi = 0; }
  clear() { this.a.iA.array.fill(-1e6); this.lo = 0; this.hi = this.max = this.n; }
}

// Puffs: sorted back to front each frame. Frames 0-7 billows, 8-11 thin dust, 12-15 thrown dirt
const K = 22; // x y z vx vy vz size grow age life rot spin frame alpha r g b heat cool drag lift kind
export class Puffs {
  constructor(T, n) { this.T = T; this.n = n; this.d = new Float32Array(n * K); this.c = 0; const q = new THREE.PlaneGeometry(2, 2); q.deleteAttribute('normal'); q.deleteAttribute('uv'); const [g, a] = inst(q, [['iA', 4], ['iB', 4], ['iC', 4]], n); this.geo = g; this.a = a; this.ord = new Uint16Array(n); this.key = new Float32Array(n); }
  add(o) { let i = this.c; if (i >= this.n) { i = rnd() * this.n | 0; if (this.d[i * K + 17] > .1) i = rnd() * this.n | 0; } else this.c++; const d = this.d, b = i * K; d[b] = o.x; d[b + 1] = o.y; d[b + 2] = o.z; d[b + 3] = o.vx || 0; d[b + 4] = o.vy || 0; d[b + 5] = o.vz || 0; d[b + 6] = o.size; d[b + 7] = o.grow ?? o.size; d[b + 8] = -(o.wait || 0); d[b + 9] = o.life; d[b + 10] = o.rot ?? rr(0, 6.28); d[b + 11] = o.spin ?? rr(-.35, .35); d[b + 12] = (o.kind === 2 ? 12 + rnd() * 4 : o.kind === 1 ? 8 + rnd() * 4 : rnd() * 8) | 0; d[b + 13] = o.alpha ?? 1; d[b + 14] = o.c[0]; d[b + 15] = o.c[1]; d[b + 16] = o.c[2]; d[b + 17] = o.heat || 0; d[b + 18] = o.cool || 1; d[b + 19] = o.drag ?? 1.5; d[b + 20] = o.lift || 0; d[b + 21] = o.kind || 0; }
  step(dt, wind) {
    const d = this.d, T = this.T; for (let i = 0; i < this.c; i++) { const b = i * K; d[b + 8] += dt; if (d[b + 8] < 0) continue; if (d[b + 8] >= d[b + 9]) { this.c--; if (i < this.c) d.copyWithin(b, this.c * K, this.c * K + K); i--; continue; }
      const t = d[b + 8] / d[b + 9], k = Math.exp(-d[b + 19] * dt), wx = wind[0] * (d[b + 21] === 2 ? 0 : 1), wz = wind[1] * (d[b + 21] === 2 ? 0 : 1); d[b + 3] = wx + (d[b + 3] - wx) * k; d[b + 4] = d[b + 4] * k + d[b + 20] * dt; d[b + 5] = wz + (d[b + 5] - wz) * k; d[b] += d[b + 3] * dt; d[b + 1] += d[b + 4] * dt; d[b + 2] += d[b + 5] * dt; d[b + 6] += d[b + 7] * dt * Math.exp(-t * 3.2); d[b + 10] += d[b + 11] * dt * (1 - t * .7); d[b + 17] *= Math.exp(-dt / d[b + 18]);
      if (d[b + 21] !== 2 && T.inside(d[b], d[b + 2])) { const g = T.height(d[b], d[b + 2]) + d[b + 6] * .22; if (d[b + 1] < g) { d[b + 1] += (g - d[b + 1]) * Math.min(1, dt * 9); if (d[b + 4] < 0) d[b + 4] = 0; } } }
  }
  write(cam) {
    const d = this.d, A = this.a.iA.array, B = this.a.iB.array, C = this.a.iC.array, e = cam.matrixWorld.elements, fx = e[8], fy = e[9], fz = e[10]; let n = 0; for (let i = 0; i < this.c; i++) if (d[i * K + 8] >= 0) { this.key[i] = d[i * K] * fx + d[i * K + 1] * fy + d[i * K + 2] * fz; this.ord[n++] = i; }
    const key = this.key; this.ord.subarray(0, n).sort((a, b) => key[a] - key[b]);
    for (let q = 0; q < n; q++) { const b = this.ord[q] * K, o = q * 4, t = d[b + 8] / d[b + 9], kind = d[b + 21], heat = d[b + 17], fin = Math.min(1, d[b + 8] * 14), fade = kind === 2 ? 1 - smooth(.45, 1, t) * .5 : 1 - smooth(.35, 1, t) * .8; A[o] = d[b]; A[o + 1] = d[b + 1]; A[o + 2] = d[b + 2]; A[o + 3] = d[b + 6]; B[o] = d[b + 10]; B[o + 1] = d[b + 12]; B[o + 2] = d[b + 13] * fin * fade; B[o + 3] = heat; C[o] = d[b + 14]; C[o + 1] = d[b + 15]; C[o + 2] = d[b + 16]; C[o + 3] = kind === 2 ? smooth(.15, 1, t) * .95 : smooth(.12, 1, t) * .82; }
    this.geo.instanceCount = n; for (const k in this.a) { const a = this.a[k]; a.clearUpdateRanges(); a.addUpdateRange(0, n * 4); a.needsUpdate = n > 0; } return n;
  }
  clear() { this.c = 0; }
}

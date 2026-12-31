import * as THREE from 'three';

/** Small repeatable random generator, so every visitor sees the same garden. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Collects vertices that share the "grow from the ground" attributes. */
class Builder {
  pos: number[] = []; nor: number[] = []; uv: number[] = []; col: number[] = [];
  base: number[] = []; pivot: number[] = []; delay: number[] = []; idx: number[] = [];
  vert(p: THREE.Vector3, n: THREE.Vector3, u: number, v: number, c: number, base: THREE.Vector3, pivot: THREE.Vector3, d: number, tint = 0) {
    this.pos.push(p.x, p.y, p.z); this.nor.push(n.x, n.y, n.z); this.uv.push(u, v);
    this.col.push(c * (1 + tint * 0.5), c * (1 + tint * 0.15), c * (1 - tint * 0.35));
    this.base.push(base.x, base.y, base.z); this.pivot.push(pivot.x, pivot.y, pivot.z); this.delay.push(d);
    return this.pos.length / 3 - 1;
  }
  build() {
    const g = new THREE.BufferGeometry();
    const f = (n: string, a: number[], s: number) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    f('position', this.pos, 3); f('normal', this.nor, 3); f('uv', this.uv, 2); f('color', this.col, 3);
    f('aBase', this.base, 3); f('aPivot', this.pivot, 3); f('aDelay', this.delay, 1);
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

const UP = new THREE.Vector3(0, 1, 0);

function tube(b: Builder, pts: THREE.Vector3[], radii: number[], base: THREE.Vector3, sides = 7) {
  const rings: number[][] = [];
  let run = 0;
  const ref = new THREE.Vector3(1, 0, 0.3).normalize();
  for (let i = 0; i < pts.length; i++) {
    const dir = new THREE.Vector3().subVectors(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]).normalize();
    const s = new THREE.Vector3().crossVectors(dir, ref).normalize();
    const t = new THREE.Vector3().crossVectors(dir, s).normalize();
    if (i) run += pts[i].distanceTo(pts[i - 1]);
    const ring: number[] = [];
    for (let k = 0; k <= sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      const n = new THREE.Vector3().addScaledVector(s, Math.cos(a)).addScaledVector(t, Math.sin(a));
      const p = pts[i].clone().addScaledVector(n, radii[i]);
      ring.push(b.vert(p, n, k / sides, run * 2.2, 1, base, base, 0));
    }
    rings.push(ring);
  }
  for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < sides; k++) {
    const [a, c, d, e] = [rings[i][k], rings[i][k + 1], rings[i + 1][k], rings[i + 1][k + 1]];
    b.idx.push(a, d, c, c, d, e);
  }
}

function card(b: Builder, at: THREE.Vector3, dir: THREE.Vector3, size: number, normal: THREE.Vector3, shade: number, tint: number, base: THREE.Vector3, delay: number, r: () => number) {
  const side = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).cross(dir).normalize();
  const c = [[-0.5, 0], [0.5, 0], [-0.5, 1], [0.5, 1]].map(([u, v]) => {
    const p = at.clone().addScaledVector(side, u * size).addScaledVector(dir, (v - 0.12) * size);
    return b.vert(p, normal, u + 0.5, v, shade, base, at, delay, tint);
  });
  b.idx.push(c[0], c[1], c[2], c[2], c[1], c[3]);
}

type TreeSpec = { x: number; z: number; h: number; seed: number; spread?: number; density?: number };

/** A broad-leaved tree: a forking trunk with leaf sprays at the tips. */
function tree(wood: Builder, leaves: Builder, s: TreeSpec) {
  const r = rng(s.seed);
  const base = new THREE.Vector3(s.x, 0.03, s.z);
  const spread = s.spread ?? 1;
  const tips: { p: THREE.Vector3; d: THREE.Vector3 }[] = [];
  const grow = (p: THREE.Vector3, d: THREE.Vector3, len: number, rad: number, level: number) => {
    const pts = [p.clone()], radii = [rad];
    const dir = d.clone();
    const n = level === 0 ? 7 : 5;
    let q = p.clone();
    for (let i = 1; i <= n; i++) {
      dir.add(new THREE.Vector3((r() - 0.5) * 0.26, level ? 0.07 : 0.03, (r() - 0.5) * 0.26)).normalize();
      q = q.clone().addScaledVector(dir, len / n);
      pts.push(q);
      radii.push(rad * (1 - (0.42 * i) / n) * (level === 0 && i === 1 ? 0.86 : 1));
    }
    if (level === 0) radii[0] = rad * 1.45;
    tube(wood, pts, radii, base, level === 0 ? 10 : level === 1 ? 7 : 5);
    if (level === 3) { tips.push({ p: q, d: dir }, { p: pts[3], d: dir }); return; }
    const kids = level === 0 ? 5 : level === 1 ? 4 : 3;
    const turn = r() * Math.PI * 2;
    for (let k = 0; k < kids; k++) {
      const a = turn + (k / kids) * Math.PI * 2 + (r() - 0.5) * 0.6;
      const out = (level === 0 ? 0.78 : 0.86) * spread * (0.7 + 0.5 * r());
      const nd = dir.clone().add(new THREE.Vector3(Math.cos(a) * out, (r() - 0.35) * 0.3, Math.sin(a) * out)).normalize();
      const from = k === 0 ? q : pts[n - (k % 3)];
      grow(from, nd, len * (level === 0 ? 0.62 : 0.66) * (0.8 + 0.4 * r()), rad * 0.52, level + 1);
    }
  };
  grow(base, new THREE.Vector3((r() - 0.5) * 0.12, 1, (r() - 0.5) * 0.12).normalize(), s.h * 0.4, s.h * 0.026, 0);

  const c = new THREE.Vector3();
  tips.forEach((t) => c.add(t.p));
  c.divideScalar(tips.length);
  const R = Math.max(...tips.map((t) => t.p.distanceTo(c)));
  const per = Math.max(2, Math.round((s.density ?? 1) * 7));
  for (const t of tips) for (let k = 0; k < per; k++) {
    const p = t.p.clone().add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(s.h * 0.14));
    const out = p.clone().sub(c);
    const depth = Math.min(1, out.length() / R);
    const n = out.clone().normalize().add(new THREE.Vector3(0, 0.35, 0)).normalize();
    const d = t.d.clone().add(n.clone().multiplyScalar(0.8)).add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(1.1)).normalize();
    const shade = (0.42 + 0.5 * depth) * (0.8 + 0.28 * (n.y * 0.5 + 0.5)) * (0.86 + 0.28 * r());
    card(leaves, p, d, s.h * (0.13 + 0.06 * r()), n, shade, r() * 0.3 - 0.06, base, 0.3 + 0.4 * r(), r);
  }
}

function shrub(leaves: Builder, x: number, z: number, h: number, seed: number) {
  const r = rng(seed);
  const base = new THREE.Vector3(x, 0.03, z);
  const c = new THREE.Vector3(x, h * 0.4, z);
  for (let k = 0; k < 34; k++) {
    const a = r() * Math.PI * 2, e = r() * 1.35, R = h * (0.3 + 0.28 * r());
    const n = new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e));
    const p = c.clone().addScaledVector(n, R * 0.8);
    card(leaves, p, n.clone().add(new THREE.Vector3(0, 0.3, 0)).normalize(), h * (0.42 + 0.2 * r()), n, (0.5 + 0.38 * n.y) * (0.85 + 0.3 * r()), r() * 0.2, base, 0.15 + 0.4 * r(), r);
  }
}

function palm(wood: Builder, fronds: Builder, x: number, z: number, h: number, seed: number) {
  const r = rng(seed);
  const base = new THREE.Vector3(x, 0.03, z);
  const lean = new THREE.Vector3((r() - 0.5) * 0.22, 0, (r() - 0.5) * 0.22);
  const pts: THREE.Vector3[] = [], radii: number[] = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    pts.push(base.clone().add(new THREE.Vector3(lean.x * t * t * h, t * h, lean.z * t * t * h)));
    radii.push(h * (0.034 - 0.013 * t + (t < 0.08 ? 0.016 * (1 - t / 0.08) : 0)) * (i % 2 ? 1 : 0.93));
  }
  tube(wood, pts, radii, base, 10);
  const top = pts[26];
  const N = 19;
  for (let k = 0; k < N; k++) {
    const az = k * 2.399 + r() * 0.3;
    const el = THREE.MathUtils.lerp(1.25, -0.15, k / (N - 1)) + (r() - 0.5) * 0.15;
    const L = h * (0.44 + 0.1 * r());
    const flat = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    const side = new THREE.Vector3().crossVectors(flat, UP).normalize();
    const segs = 10;
    let p = top.clone(), a = el;
    let prev: number[] | null = null;
    const shade = (0.62 + 0.4 * (k < N * 0.6 ? 1 : 0.55)) * (0.9 + 0.2 * r());
    const delay = 0.3 + 0.35 * r();
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const dir = flat.clone().multiplyScalar(Math.cos(a)).addScaledVector(UP, Math.sin(a));
      const nrm = flat.clone().multiplyScalar(-Math.sin(a)).addScaledVector(UP, Math.cos(a));
      const w = L * 0.2;
      const l = p.clone().addScaledVector(side, -w).addScaledVector(nrm, -w * 0.45);
      const q = p.clone().addScaledVector(side, w).addScaledVector(nrm, -w * 0.45);
      const bend = nrm.clone().addScaledVector(UP, 0.6).normalize();
      const row = [
        fronds.vert(l, bend, t * 0.94, 0, shade, base, top, delay, 0.12 * r()),
        fronds.vert(p.clone(), bend, t * 0.94, 0.5, shade, base, top, delay, 0.05),
        fronds.vert(q, bend, t * 0.94, 1, shade, base, top, delay, 0.12 * r()),
      ];
      if (prev) for (const o of [0, 1]) fronds.idx.push(prev[o], prev[o + 1], row[o], row[o], prev[o + 1], row[o + 1]);
      prev = row;
      p = p.clone().addScaledVector(dir, L / segs);
      a -= 0.075 + 0.13 * t * (1.1 - el * 0.2);
    }
  }
}

function tufts(b: Builder, count: number, spots: (r: () => number) => [number, number], seed: number) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const [x, z] = spots(r);
    // Keep the play area and the path clear.
    if (Math.hypot(x - 0.95, z + 0.42) < 0.9 || (Math.abs(x) < 0.5 && z > 0.05)) continue;
    const at = new THREE.Vector3(x, 0.045, z);
    const s = 0.05 + 0.055 * r();
    const a = r() * Math.PI;
    for (const o of [0, Math.PI / 2]) {
      const side = new THREE.Vector3(Math.cos(a + o), 0, Math.sin(a + o));
      const n = new THREE.Vector3(0, 1, 0);
      const c = [[-0.5, 0], [0.5, 0], [-0.5, 1], [0.5, 1]].map(([u, v]) =>
        b.vert(at.clone().addScaledVector(side, u * s).addScaledVector(UP, v * s), n, u + 0.5, v, (0.86 + 0.5 * v) * (0.85 + 0.3 * r()), at, at, 0.1 + 0.45 * r(), r() * 0.25));
      b.idx.push(c[0], c[1], c[2], c[2], c[1], c[3]);
    }
  }
}

export type Order = { kind: 'tree' | 'palm' | 'shrub'; x: number; z: number; h: number; seed: number; density?: number; spread?: number };

/** Trees, palms and shrubs for any scene. */
export function buildPlants(orders: Order[], density = 1) {
  const wood = new Builder(), leaves = new Builder(), fronds = new Builder();
  for (const o of orders) {
    if (o.kind === 'tree') tree(wood, leaves, { ...o, density: (o.density ?? 1) * density });
    else if (o.kind === 'palm') palm(wood, fronds, o.x, o.z, o.h, o.seed);
    else shrub(leaves, o.x, o.z, o.h, o.seed);
  }
  const has = (b: Builder) => (b.pos.length ? b.build() : null);
  return { wood: has(wood), leaves: has(leaves), fronds: has(fronds) };
}

export function buildGarden(phone: boolean) {
  const wood = new Builder(), leaves = new Builder(), fronds = new Builder(), grass = new Builder();
  const density = phone ? 0.45 : 1;
  tree(wood, leaves, { x: -1.45, z: -1.05, h: 2.25, seed: 11, density });
  tree(wood, leaves, { x: 1.7, z: -1.3, h: 1.75, seed: 29, density, spread: 0.9 });
  palm(wood, fronds, -2.02, 1.2, 1.75, 5);
  palm(wood, fronds, 2.08, 1.22, 1.55, 8);
  const r = rng(77);
  for (let x = -2.2; x <= 2.21; x += 0.34) shrub(leaves, x + (r() - 0.5) * 0.06, -1.76, 0.24 + 0.07 * r(), 100 + Math.round(x * 50));
  for (const z of [-0.2, 0.22, 0.62]) shrub(leaves, -2.24, z, 0.22 + 0.05 * r(), 300 + Math.round(z * 90));
  for (const x of [-1.5, -1.08, 1.08, 1.5]) shrub(leaves, x, 1.76, 0.2 + 0.05 * r(), 500 + Math.round(x * 90));
  tufts(grass, phone ? 260 : 1100, (q) => {
    const e = q();
    if (e < 0.55) return [(q() - 0.5) * 4.7, (q() - 0.5) * 3.7];
    if (e < 0.75) return [(q() < 0.5 ? -1 : 1) * (2.3 + q() * 0.1), (q() - 0.5) * 3.7];
    return [(q() - 0.5) * 4.7, -1.86 + q() * 0.12];
  }, 41);
  return { wood: wood.build(), leaves: leaves.build(), fronds: fronds.build(), grass: grass.build() };
}

/** Adds growth and a little wind to any standard or depth material. */
export function plantShader(uniforms: { uGrow: { value: number }; uTime: { value: number } }, wind: number, bentNormals = false) {
  return (shader: { uniforms: Record<string, unknown>; vertexShader: string; fragmentShader: string }) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 aBase; attribute vec3 aPivot; attribute float aDelay;
        uniform float uGrow; uniform float uTime;`)
      .replace('#include <begin_vertex>', `
        float open_ = smoothstep(aDelay, aDelay + 0.3, uGrow);
        float rise_ = 1.0 - pow(1.0 - clamp(uGrow * 1.15, 0.0, 1.0), 2.0);
        vec3 transformed = aPivot + (position - aPivot) * (aDelay > 0.0 ? open_ : 1.0);
        transformed = aBase + (transformed - aBase) * rise_;
        float bend_ = max(0.0, transformed.y - aBase.y);
        transformed.x += sin(uTime * 0.9 + aBase.x * 2.0 + position.y * 1.7 + position.z) * bend_ * bend_ * ${wind.toFixed(4)};
        transformed.z += cos(uTime * 0.7 + aBase.z * 2.3 + position.x * 1.9) * bend_ * bend_ * ${(wind * 0.7).toFixed(4)};`);
    if (bentNormals) shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', `
        #include <normal_fragment_begin>
        normal = normalize(vNormal);`);
  };
}

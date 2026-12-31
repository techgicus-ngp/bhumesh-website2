import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { plot } from '../store';
import type { Textures } from '../textures';

const SEG = 170;

/**
 * A slab that unrolls like a ribbon. The part still rolled up is a true spiral,
 * so its size shrinks as the road gets longer.
 */
class Ribbon {
  geo = new THREE.BufferGeometry();
  private last = -1;
  constructor(private L: number, private w0: number, private w1: number, private th: number, private lift = 0) {
    const n = (SEG + 1) * 8;
    const uv = new Float32Array(n * 2);
    const idx: number[] = [];
    for (let i = 0; i <= SEG; i++) {
      const s = (i / SEG) * L;
      const across = [w0, w1, w0, w1, w0, w0 - th, w1, w1 + th];
      for (let k = 0; k < 8; k++) { uv[(i * 8 + k) * 2] = s; uv[(i * 8 + k) * 2 + 1] = across[k]; }
      if (i === SEG) break;
      const a = i * 8, b = a + 8;
      idx.push(a, a + 1, b, b, a + 1, b + 1); // top
      idx.push(a + 2, b + 2, a + 3, a + 3, b + 2, b + 3); // underside
      idx.push(a + 4, b + 4, a + 5, a + 5, b + 4, b + 5); // left edge
      idx.push(a + 6, a + 7, b + 6, b + 6, a + 7, b + 7); // right edge
    }
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.geo.setIndex(idx);
    this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(L / 2, 0, (w0 + w1) / 2), L);
    this.set(0);
  }
  set(p: number) {
    if (Math.abs(p - this.last) < 1e-4) return;
    this.last = p;
    const { L, w0, w1, th, lift } = this;
    const pos = this.geo.attributes.position.array as Float32Array;
    const nor = this.geo.attributes.normal.array as Float32Array;
    const u = p * L, left = L - u;
    const core = 0.16, pitch = th * 1.18;
    const r0 = Math.sqrt(core * core + (left * pitch) / Math.PI);
    for (let i = 0; i <= SEG; i++) {
      const s = (i / SEG) * L;
      let x = s, y = 0, nx = 0, ny = 1;
      if (s > u) {
        const d = s - u;
        const r = Math.sqrt(Math.max(core * core, r0 * r0 - (d * pitch) / Math.PI));
        const a = ((r0 - r) * 2 * Math.PI) / pitch; // angle travelled along the spiral
        nx = -Math.sin(a); ny = Math.cos(a);
        x = u + r * Math.sin(a); y = r0 - r * Math.cos(a);
      }
      y += lift;
      const tx = x + nx * th, ty = y + ny * th;
      const P = [tx, ty, w0, tx, ty, w1, x, y, w0, x, y, w1, tx, ty, w0, x, y, w0, tx, ty, w1, x, y, w1];
      pos.set(P, i * 24);
      const N = [nx, ny, 0, nx, ny, 0, -nx, -ny, 0, -nx, -ny, 0, 0, 0, -1, 0, 0, -1, 0, 0, 1, 0, 0, 1];
      nor.set(N, i * 24);
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.normal.needsUpdate = true;
  }
}

function concrete(t: Textures, centre: number) {
  const m = new THREE.MeshStandardMaterial({ map: t.concrete, color: new THREE.Color(1.16, 1.155, 1.14), normalMap: t['concrete-n'] ?? null, roughness: 0.9 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vBay;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBay = uv;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vBay;')
      .replace('#include <map_fragment>', `
        diffuseColor *= texture2D(map, vBay / 3.4);
        float bay = abs(fract(vBay.x / 1.35 + 0.5) - 0.5) * 1.35;
        float mid = abs(vBay.y - ${centre.toFixed(3)});
        float j = min(bay, mid);
        float aa = fwidth(j) + 0.004;
        diffuseColor.rgb *= 1.0 - 0.5 * (1.0 - smoothstep(0.006, 0.006 + aa, j));
        float slab = fract(sin(dot(floor(vec2(vBay.x / 1.35 + 0.0, step(${centre.toFixed(3)}, vBay.y))), vec2(12.98, 78.2))) * 43758.5);
        diffuseColor.rgb *= 0.95 + 0.09 * slab;`);
  };
  return m;
}

/** The 40 ft front road, the 30 ft side road, and a paved edge along the plot. */
export default function Roads({ textures: t }: { textures: Textures }) {
  const front = useRef<THREE.Group>(null), side = useRef<THREE.Group>(null);
  const m = useMemo(() => {
    const paver = t.paver.clone();
    paver.repeat.set(1.55, 3.1);
    return {
      frontRoad: new Ribbon(8, 0, 4, 0.1), frontEdge: new Ribbon(5.32, 0, 0.32, 0.03, 0.1),
      sideRoad: new Ribbon(4, 0, 3, 0.1), sideEdge: new Ribbon(4, 0, 0.32, 0.03, 0.1),
      a: concrete(t, 2.16), b: concrete(t, 1.66),
      paver: new THREE.MeshStandardMaterial({ map: paver, roughness: 0.92 }),
    };
  }, [t]);

  useFrame(() => {
    const run = (g: THREE.Group | null, v: number, road: Ribbon, edge: Ribbon, ratio: number) => {
      if (!g) return;
      g.visible = v > 0.001;
      if (!g.visible) return;
      const wide = THREE.MathUtils.smoothstep(v, 0, 0.14);
      const p = THREE.MathUtils.clamp((v - 0.1) / 0.9, 0, 1);
      g.scale.z = Math.max(0.001, wide);
      road.set(p);
      edge.set(THREE.MathUtils.clamp(p * ratio, 0, 1));
    };
    run(front.current, plot.a.roadFront, m.frontRoad, m.frontEdge, 8 / 5.32);
    run(side.current, plot.a.roadSide, m.sideRoad, m.sideEdge, 1);
  });

  return (
    <>
      <group ref={front} position={[-2.5, 0, 2]}>
        <mesh geometry={m.frontRoad.geo} material={m.a} castShadow receiveShadow />
        <mesh geometry={m.frontEdge.geo} material={m.paver} castShadow receiveShadow />
      </group>
      <group ref={side} position={[2.5, 0, 2]} rotation-y={Math.PI / 2}>
        <mesh geometry={m.sideRoad.geo} material={m.b} castShadow receiveShadow />
        <mesh geometry={m.sideEdge.geo} material={m.paver} castShadow receiveShadow />
      </group>
    </>
  );
}

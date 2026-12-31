import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { plot } from '../store';
import type { Textures } from '../textures';

const W = 5, D = 4, H = 1.1;

/** Four sides with one unbroken texture running around the corners. */
function sides() {
  const c: [number, number][] = [[-W / 2, D / 2], [W / 2, D / 2], [W / 2, -D / 2], [-W / 2, -D / 2], [-W / 2, D / 2]];
  const n: [number, number][] = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [];
  let run = 0;
  for (let i = 0; i < 4; i++) {
    const [a, b] = [c[i], c[i + 1]];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const o = i * 4;
    pos.push(a[0], 0, a[1], b[0], 0, b[1], a[0], -H, a[1], b[0], -H, b[1]);
    for (let k = 0; k < 4; k++) nor.push(n[i][0], 0, n[i][1]);
    const u0 = run / 4.4, u1 = (run + len) / 4.4;
    uv.push(u0, 1, u1, 1, u0, 0, u1, 0);
    idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
    run += len;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

/** The block of land that is cut from the grid, with its red outline. */
export default function Plot({ textures: t }: { textures: Textures }) {
  const block = useRef<THREE.Group>(null), cover = useRef<THREE.Mesh>(null);
  const line = useRef<(THREE.Mesh | null)[]>([]);
  const geo = useMemo(sides, []);
  const { cut, top, reveal } = useMemo(() => {
    const reveal = { value: 0 };
    const cut = new THREE.MeshStandardMaterial({ map: t['soil-cut'], normalMap: t['soil-cut-n'] ?? null, normalScale: new THREE.Vector2(1.1, 1.1), roughness: 0.97 });
    const soil = t['soil-top'].clone();
    soil.repeat.set(1.7, 1.36);
    const bump = t['soil-top-n']?.clone();
    bump?.repeat.set(1.7, 1.36);
    const top = new THREE.MeshStandardMaterial({ map: soil, normalMap: bump ?? null, roughness: 1 });
    // The soil spreads over the pale plan from the middle, then the block is ready to lift.
    top.onBeforeCompile = (s) => {
      s.uniforms.uReveal = reveal;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ = position.xy;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vQ; uniform float uReveal;')
        .replace('#include <map_fragment>', `#include <map_fragment>
          float grain = dot(diffuseColor.rgb, vec3(2.2));
          float front = uReveal * 1.75 - (length(vQ / vec2(2.5, 2.0)) * 0.7 + clamp(0.9 - grain, 0.05, 0.7));
          if (front < 0.0) discard;`);
    };
    return { cut, top, reveal };
  }, [t]);

  useFrame(() => {
    reveal.value = plot.a.soil;
    if (block.current) block.current.visible = plot.y.soil > 0.002;
    if (cover.current) cover.current.visible = plot.a.soil > 0.002;
    // The outline runs once around the plot, side by side.
    const p = plot.a.outline * 4;
    line.current.forEach((m, i) => {
      if (!m) return;
      const s = THREE.MathUtils.clamp(p - i, 0, 1);
      m.visible = s > 0;
      m.scale.x = Math.max(s, 0.0001);
    });
  });

  const w = 0.075;
  // start corner, direction, length
  const runs: [number, number, number, number][] = [
    [-W / 2 - w / 2, D / 2, 0, W + w],
    [W / 2, D / 2 + w / 2, Math.PI / 2, D + w],
    [W / 2 + w / 2, -D / 2, Math.PI, W + w],
    [-W / 2, -D / 2 - w / 2, -Math.PI / 2, D + w],
  ];
  return (
    <group>
      <mesh ref={cover} rotation-x={-Math.PI / 2} position-y={0.006} material={top} receiveShadow><planeGeometry args={[W, D]} /></mesh>
      <group ref={block}>
      <mesh geometry={geo} material={cut} castShadow receiveShadow />
      <mesh rotation-x={Math.PI / 2} position-y={-H} castShadow>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial map={t['soil-top']} color="#c9b8a2" roughness={1} />
      </mesh>
      </group>
      {runs.map(([x, z, ry, len], i) => (
        <group key={i} position={[x, 0.014, z]} rotation-y={ry}>
          <mesh ref={(m) => { line.current[i] = m; }} position={[0, 0, 0]}>
            <boxGeometry args={[len, 0.02, w]} onUpdate={(g) => { if (!g.userData.moved) { g.translate(len / 2, 0, 0); g.userData.moved = true; } }} />
            <meshStandardMaterial color="#B66C4E" emissive="#B66C4E" emissiveIntensity={0.28} roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

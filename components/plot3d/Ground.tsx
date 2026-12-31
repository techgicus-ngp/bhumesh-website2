import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Kit } from './kit';
import { plot } from './store';
import type { Textures } from './textures';

const PIT = 1.65; // depth of the cut under the plot
const FAR = 9e3;

/** The neighbouring homes as plain white volumes, the way an architect shows the surroundings of a model. */
function neighbours() {
  const k = new Kit(), W = '#efeae0', S = '#e2dbcd';
  const home = (x: number, z: number, w: number, d: number, h: number, up: [number, number, number, number, number] | null) => {
    k.box(w, h, d, x, 0, z, W).box(w + 0.12, 0.06, d + 0.12, x, h, z, S);
    if (up) k.box(up[0], up[1], up[2], x + up[3], h + 0.06, z + up[4], W).box(up[0] + 0.1, 0.06, up[2] + 0.1, x + up[3], h + 0.06 + up[1], z + up[4], S);
  };
  home(-5.1, -0.2, 2.7, 2.3, 1.05, [1.7, 0.95, 1.8, 0.4, -0.1]);
  home(-5, -4.1, 2.9, 2.2, 1.0, null);
  home(0.1, -4.2, 2.6, 2.3, 1.05, [2.5, 0.95, 1.5, 0, -0.3]);
  home(8.1, -0.1, 2.5, 2.4, 1.05, [1.6, 0.9, 2.2, 0.4, 0]);
  home(8, -4.2, 2.8, 2.1, 1.0, [1.5, 0.95, 1.6, -0.5, 0]);
  return k.build();
}

/** A pale model base with the neighbouring plots and roads engraved in it. It fades into the page and opens where the plot is lifted. */
export default function Ground({ textures: t }: { textures: Textures }) {
  const below = useRef<THREE.Group>(null), pit = useRef<THREE.Group>(null), trench = useRef<THREE.Mesh>(null);
  const m = useMemo(() => {
    const u = { uHoleA: { value: new THREE.Vector4(FAR, FAR, FAR, FAR) }, uHoleB: { value: new THREE.Vector4(FAR, FAR, FAR, FAR) } };
    const base = new THREE.MeshStandardMaterial({ color: '#f3ead9', roughness: 0.96, transparent: true });
    base.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = (modelMatrix * vec4(position, 1.0)).xz;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>
          varying vec2 vP; uniform vec4 uHoleA; uniform vec4 uHoleB;
          bool hole(vec4 r) { return vP.x > r.x && vP.x < r.z && vP.y > r.y && vP.y < r.w; }
          float cut(float d, float w) { float a = fwidth(d); return 1.0 - smoothstep(w, w + a * 1.4, abs(d)); }`)
        .replace('#include <map_fragment>', `
          if (hole(uHoleA) || hole(uHoleB)) discard;
          // Blocks of 50 x 40 ft plots between the 40 ft and the 30 ft road.
          vec2 f = mod(vP + vec2(17.5, 6.0), vec2(23.0, 12.0));
          bool road = f.x > 20.0 || f.y > 8.0;
          float lines = max(cut(min(f.x, abs(f.x - 20.0)), 0.02), cut(min(f.y, abs(f.y - 8.0)), 0.02));
          if (!road) { vec2 q = mod(f, vec2(5.0, 4.0)); lines = max(lines, max(cut(min(q.x, 5.0 - q.x), 0.012), cut(min(q.y, 4.0 - q.y), 0.012))); }
          diffuseColor.rgb = mix(diffuseColor.rgb, road ? vec3(0.71, 0.64, 0.53) : diffuseColor.rgb, 0.75);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.43, 0.34), lines * 0.62);
          diffuseColor.a = 1.0 - smoothstep(5.5, 12.5, length((vP - vec2(0.9, 0.6)) * vec2(1.0, 1.06)));`);
    };
    // The base is see-through at its rim. This sheet draws nothing but hides the pit wherever the ground is not open.
    const cover = new THREE.MeshBasicMaterial({ colorWrite: false });
    cover.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = (modelMatrix * vec4(position, 1.0)).xz;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vP; uniform vec4 uHoleA; uniform vec4 uHoleB;\nbool hole(vec4 r) { return vP.x > r.x && vP.x < r.z && vP.y > r.y && vP.y < r.w; }')
        .replace('void main() {', 'void main() {\nif (hole(uHoleA) || hole(uHoleB)) discard;');
    };
    const wall = t['soil-cut'].clone(); wall.repeat.set(1, 1);
    return {
      u, base, cover, homes: neighbours(),
      white: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }),
      walls: new THREE.MeshStandardMaterial({ map: wall, color: '#a3968b', side: THREE.BackSide, roughness: 1 }),
      bed: new THREE.MeshStandardMaterial({ map: t['soil-top'], color: '#5f5148', roughness: 1 }),
    };
  }, [t]);

  useFrame(() => {
    const { a, y } = plot, lifted = y.soil > 0.002, w = a.trench * 0.42;
    if (lifted) m.u.uHoleA.value.set(-2.5, -2, 2.5, 2); else m.u.uHoleA.value.setScalar(FAR);
    if (w > 0.004) m.u.uHoleB.value.set(-2.44, 4 - w, 5.44, 4 + w); else m.u.uHoleB.value.setScalar(FAR);
    if (pit.current) pit.current.visible = lifted;
    if (trench.current) trench.current.visible = w > 0.004;
  });

  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.002} material={m.base} receiveShadow renderOrder={-1}><planeGeometry args={[36, 36]} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.006} material={m.cover} renderOrder={-2}><planeGeometry args={[120, 120]} /></mesh>
      <mesh geometry={m.homes} material={m.white} castShadow receiveShadow />
      <group ref={below}>
        <group ref={pit}>
          <mesh position={[0, -PIT / 2 - 0.004, 0]} material={m.walls} receiveShadow><boxGeometry args={[5, PIT, 4]} /></mesh>
          <mesh position={[0, -PIT, 0]} rotation-x={-Math.PI / 2} material={m.bed} receiveShadow><planeGeometry args={[5, 4]} /></mesh>
        </group>
        <mesh ref={trench} position={[1.5, -0.55, 4]} material={m.walls} receiveShadow><boxGeometry args={[7.88, 1.085, 0.84]} /></mesh>
      </group>
    </>
  );
}

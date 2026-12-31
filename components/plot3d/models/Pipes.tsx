import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { plot } from '../store';
import type { Textures } from '../textures';

/** Blue water main under the plot, with one connection rising into it. A soft light travels inside. */
export function WaterPipe() {
  const ref = useRef<THREE.Mesh>(null);
  const { geo, mat, u } = useMemo(() => {
    const parts: THREE.BufferGeometry[] = [];
    const along = (r: number, len: number, x: number) => new THREE.CylinderGeometry(r, r, len, 28, 1).rotateZ(Math.PI / 2).translate(x, 0, 0);
    parts.push(along(0.085, 5, 0));
    for (const x of [-1.6, 0, 1.6]) {
      parts.push(along(0.112, 0.2, x), along(0.124, 0.03, x - 0.095), along(0.124, 0.03, x + 0.095));
    }
    for (const x of [-2.48, 2.48]) parts.push(along(0.12, 0.05, x));
    parts.push(new THREE.CylinderGeometry(0.052, 0.052, 0.34, 20).translate(0.8, 0.17, 0));
    parts.push(along(0.108, 0.22, 0.8), new THREE.CylinderGeometry(0.07, 0.07, 0.07, 20).translate(0.8, 0.1, 0));
    const u = { uLen: { value: 0 }, uPulse: { value: 0 }, uGlow: { value: 0 } };
    const mat = new THREE.MeshPhysicalMaterial({ color: '#1c6fb4', roughness: 0.34, clearcoat: 0.5, clearcoatRoughness: 0.3 });
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vX;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvX = position.x;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vX; uniform float uLen; uniform float uPulse; uniform float uGlow;')
        .replace('void main() {', 'void main() {\nif (vX > uLen) discard;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          float d = (vX - uPulse) / 0.42;
          totalEmissiveRadiance += vec3(0.30, 0.78, 1.0) * exp(-d * d) * 1.5 * uGlow;`);
    };
    return { geo: mergeGeometries(parts)!, mat, u };
  }, []);
  useFrame(() => {
    const { water, pulse } = plot.a;
    if (ref.current) ref.current.visible = water > 0.001;
    u.uLen.value = -2.52 + 5.05 * water;
    u.uPulse.value = -3.6 + 7.2 * plot.flow;
    u.uGlow.value = pulse;
  });
  return <mesh ref={ref} geometry={geo} material={mat} position={[0, -1.36, 0.55]} castShadow receiveShadow />;
}

const PIECES = 8;

/** Concrete drain under the front road. Pieces slide in from the right and lock into each other's collars. */
export function DrainPipe({ textures }: { textures: Textures }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const well = useRef<THREE.Group>(null);
  const { geo, mat, iron } = useMemo(() => {
    const p = (r: number, x: number) => new THREE.Vector2(r, x);
    // Profile of a spigot-and-socket pipe, turned around its axis. Sharp corners are doubled for clean edges.
    const pts = [
      p(0.155, 0), p(0.155, 0.86), p(0.155, 0.86), p(0.198, 0.88), p(0.198, 0.88), p(0.198, 1.06), p(0.198, 1.06),
      p(0.245, 1.06), p(0.245, 1.06), p(0.245, 0.86), p(0.245, 0.86), p(0.2, 0.8), p(0.2, 0.8), p(0.2, 0), p(0.2, 0), p(0.155, 0),
    ];
    const g = new THREE.LatheGeometry(pts, 40);
    g.rotateZ(-Math.PI / 2);
    const map = textures.concrete.clone();
    map.repeat.set(2, 1);
    return {
      geo: g,
      mat: new THREE.MeshStandardMaterial({ map, color: new THREE.Color(1.12, 1.09, 1.03), roughness: 0.95, side: THREE.DoubleSide }),
      iron: new THREE.MeshStandardMaterial({ color: '#3b3f43', roughness: 0.6, metalness: 0.6 }),
    };
  }, [textures]);

  useFrame(() => {
    const p = plot.a.drain;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const t = THREE.MathUtils.clamp((p - i * 0.1) / 0.3, 0, 1);
      const e = 1 - Math.pow(1 - t, 3);
      m.visible = t > 0.001;
      m.position.x = -2.5 + i + (1 - e) * (2.6 + i * 0.12);
      m.scale.setScalar(Math.min(1, 0.05 + t * 5));
    });
    if (well.current) {
      const t = THREE.MathUtils.smoothstep(p, 0.8, 1);
      well.current.visible = t > 0.001;
      well.current.scale.y = Math.max(0.001, t);
    }
  });

  return (
    <group position={[0, -0.6, 4]}>
      {Array.from({ length: PIECES }, (_, i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m; }} geometry={geo} material={mat} castShadow receiveShadow />
      ))}
      <group ref={well} position={[3.98, 0.12, 0]}>
        <mesh position-y={0.22} material={mat} castShadow receiveShadow><cylinderGeometry args={[0.24, 0.31, 0.44, 32]} /></mesh>
        <mesh position-y={0.45} material={iron} castShadow><cylinderGeometry args={[0.2, 0.2, 0.025, 32]} /></mesh>
      </group>
    </group>
  );
}

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { houseParts } from '../house';
import { paint } from '../kit';
import type { Order } from '../plant-geometry';
import Plants from '../Plants';
import { plot } from '../store';
import type { Textures } from '../textures';

const PLANTS: Order[] = [
  { kind: 'tree', x: -1.95, z: -1.35, h: 2.1, seed: 11 }, { kind: 'palm', x: 2.1, z: 1.3, h: 1.6, seed: 8 }, { kind: 'palm', x: -2.1, z: 1.35, h: 1.75, seed: 5 },
  ...[-1.4, -1.05, 1.4, 1.75].map((x, i) => ({ kind: 'shrub' as const, x, z: 1.7, h: 0.24, seed: 60 + i })),
  ...[-0.9, -0.5, 0, 0.4].map((z, i) => ({ kind: 'shrub' as const, x: 2.2, z, h: 0.26, seed: 80 + i })),
  ...[-1.6, -1.2, -0.8, 0.2, 0.7, 1.2].map((x, i) => ({ kind: 'shrub' as const, x, z: -1.72, h: 0.28, seed: 120 + i })),
];
const arrive = (v: number) => 1 - Math.pow(1 - THREE.MathUtils.clamp(v, 0, 1), 3);

/** A modern white home like the ones on the client's sites, built floor by floor, with lawn, path and trees. */
export default function House({ phone, textures: t }: { phone: boolean; textures: Textures }) {
  const parts = useRef<(THREE.Group | null)[]>([]), ground = useRef<THREE.Group>(null);
  const m = useMemo(() => {
    const lawn = t.lawn.clone(); lawn.repeat.set(2.1, 1.65);
    const bump = t['lawn-n']?.clone(); bump?.repeat.set(2.1, 1.65);
    const pav = t.paver.clone(); pav.repeat.set(1.6, 1.2);
    return {
      parts: houseParts(), wall: paint({ roughness: 0.82 }),
      lawn: new THREE.MeshStandardMaterial({ map: lawn, normalMap: bump ?? null, roughness: 1, color: new THREE.Color(0.98, 1, 0.86), transparent: true }),
      path: new THREE.MeshStandardMaterial({ map: pav, roughness: 0.92, transparent: true }),
    };
  }, [t]);
  useFrame(() => {
    const h = plot.a.house, g = ground.current;
    if (!g) return;
    g.visible = h > 0.002;
    m.lawn.opacity = m.path.opacity = arrive(h * 3);
    parts.current.forEach((p, i) => {
      if (!p) return;
      const v = (h - 0.08 - i * 0.14) / 0.3, k = arrive(v);
      p.visible = v > 0.001;
      p.position.y = (1 - k) * 0.35;
      p.scale.y = Math.max(0.01, k);
    });
  });
  return (
    <group ref={ground}>
      <mesh position-y={0.028} rotation-x={-Math.PI / 2} material={m.lawn} receiveShadow><planeGeometry args={[4.82, 3.82]} /></mesh>
      <mesh position={[0.3, 0.036, 1.4]} rotation-x={-Math.PI / 2} material={m.path} receiveShadow><planeGeometry args={[1.3, 1.08]} /></mesh>
      <group position={[-0.1, 0.03, -0.42]}>
        {m.parts.map((p, i) => <group key={i} ref={(g) => { parts.current[i] = g; }}><mesh geometry={p.geo} material={m.wall} castShadow receiveShadow /></group>)}
      </group>
      <Plants orders={PLANTS} textures={t} density={phone ? 0.5 : 1} grow={() => THREE.MathUtils.smoothstep(plot.a.house, 0.5, 1)} />
    </group>
  );
}

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { plot } from '../store';
import type { Textures } from '../textures';
import Gate from './Gate';

const H = 0.17, T = 0.095;
const arrive = (t: number) => 1 - Math.pow(1 - THREE.MathUtils.clamp(t, 0, 1), 3);

/** Low white kerb with the orange marks used on the client's sites. */
function Kerb({ length, white, orange }: { length: number; white: THREE.Material; orange: THREE.Material }) {
  const marks = useMemo(() => {
    const n = Math.max(2, Math.round(length / 0.85));
    return Array.from({ length: n + 1 }, (_, i) => -length / 2 + 0.06 + (i * (length - 0.12)) / n);
  }, [length]);
  return (
    <group>
      <mesh position-y={H / 2} material={white} castShadow receiveShadow><boxGeometry args={[length, H, T]} /></mesh>
      {marks.map((x) => (
        <mesh key={x} position={[x, H / 2, 0]} material={orange}><boxGeometry args={[0.055, H + 0.004, T + 0.004]} /></mesh>
      ))}
    </group>
  );
}

export default function Kerbs({ textures }: { textures: Textures }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const { white, orange } = useMemo(() => ({
    white: new THREE.MeshStandardMaterial({ map: textures.concrete, color: '#ffffff', emissive: '#fffaf0', emissiveIntensity: 0.12, roughness: 0.85 }),
    orange: new THREE.MeshStandardMaterial({ color: '#b5673f', roughness: 0.8 }),
  }), [textures]);

  useFrame(() => {
    const p = plot.a.kerb;
    refs.current.forEach((g, i) => {
      if (!g) return;
      const t = arrive(p * 1.35 - i * 0.115);
      g.visible = t > 0.001;
      // Slides along its own line of approach and stops dead on the boundary.
      g.position.z = (1 - t) * 3.4;
      g.position.y = (1 - t) * 0.5;
      g.scale.x = Math.min(1, 0.02 + t * 1.6);
    });
  });

  const wx = 2.5 - T / 2, wz = 2 - T / 2;
  return (
    <group>
      <group><group ref={(g) => { refs.current[0] = g; }}>
        {[-1, 1].map((s) => (
          <group key={s} position={[s * (0.8 + (2.5 - 0.8) / 2), 0, wz]}><Kerb length={1.7} white={white} orange={orange} /></group>
        ))}
        <Gate white={white} />
      </group></group>
      <group rotation-y={Math.PI / 2}><group ref={(g) => { refs.current[1] = g; }}>
        <group position={[0, 0, wx]}><Kerb length={4} white={white} orange={orange} /></group>
      </group></group>
      <group rotation-y={Math.PI}><group ref={(g) => { refs.current[2] = g; }}>
        <group position={[0, 0, wz]}><Kerb length={5} white={white} orange={orange} /></group>
      </group></group>
      <group rotation-y={-Math.PI / 2}><group ref={(g) => { refs.current[3] = g; }}>
        <group position={[0, 0, wx]}><Kerb length={4} white={white} orange={orange} /></group>
      </group></group>
    </group>
  );
}

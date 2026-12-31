import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { plot } from '../store';

const LEAF = 0.66, HIGH = 0.5;

function leafGeometry() {
  const parts: THREE.BufferGeometry[] = [];
  const box = (w: number, h: number, d: number, x: number, y: number) => parts.push(new THREE.BoxGeometry(w, h, d).translate(x, y, 0));
  box(LEAF, 0.026, 0.024, LEAF / 2, 0.05);
  box(LEAF, 0.026, 0.024, LEAF / 2, HIGH);
  box(LEAF, 0.018, 0.02, LEAF / 2, 0.21);
  box(0.026, HIGH - 0.02, 0.026, 0.013, HIGH / 2 + 0.03);
  box(0.026, HIGH - 0.02, 0.026, LEAF - 0.013, HIGH / 2 + 0.03);
  for (let i = 1; i < 11; i++) parts.push(new THREE.CylinderGeometry(0.0058, 0.0058, HIGH - 0.05, 6).translate((i * LEAF) / 11, HIGH / 2 + 0.025, 0));
  box(LEAF - 0.05, 0.15, 0.007, LEAF / 2, 0.13);
  return mergeGeometries(parts)!;
}

/** Entrance gate: two rendered pillars and two steel leaves that swing shut. */
export default function Gate({ white }: { white: THREE.Material }) {
  const left = useRef<THREE.Group>(null), right = useRef<THREE.Group>(null);
  const geo = useMemo(leafGeometry, []);
  const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: '#232b31', roughness: 0.42, metalness: 0.75 }), []);
  const stone = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7b4a42', roughness: 0.8 }), []);
  useFrame(() => {
    const open = (1 - plot.a.gate) * 1.75;
    if (left.current) left.current.rotation.y = open;
    if (right.current) right.current.rotation.y = -open;
  });
  return (
    <group position-z={1.95}>
      {[-1, 1].map((s) => (
        <group key={s} position-x={s * 0.77}>
          <mesh position-y={0.32} material={white} castShadow receiveShadow><boxGeometry args={[0.17, 0.64, 0.17]} /></mesh>
          <mesh position-y={0.655} material={stone} castShadow><boxGeometry args={[0.225, 0.035, 0.225]} /></mesh>
          <mesh position-y={0.68} material={white} castShadow><boxGeometry args={[0.15, 0.03, 0.15]} /></mesh>
          <mesh position-y={0.05} material={stone}><boxGeometry args={[0.178, 0.1, 0.178]} /></mesh>
        </group>
      ))}
      <group ref={left} position-x={-0.672}><mesh geometry={geo} material={steel} castShadow /></group>
      <group ref={right} position-x={0.672}><mesh geometry={geo} material={steel} castShadow scale-x={-1} /></group>
    </group>
  );
}

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { plot } from '../store';

/** A drawing-style dimension line that grows from its centre. */
function Line({ length, value }: { length: number; value: () => number }) {
  const root = useRef<THREE.Group>(null), bar = useRef<THREE.Mesh>(null), ends = useRef<(THREE.Group | null)[]>([]);
  useFrame(() => {
    const v = value();
    if (!root.current || !bar.current) return;
    root.current.visible = v > 0.002;
    bar.current.scale.x = Math.max(0.001, v);
    ends.current.forEach((g, i) => { if (g) g.position.x = (i ? 1 : -1) * (length / 2) * v; });
  });
  const ink = <meshBasicMaterial color="#10263B" toneMapped={false} />;
  return (
    <group ref={root}>
      <mesh ref={bar}><boxGeometry args={[length, 0.014, 0.022]} />{ink}</mesh>
      {[0, 1].map((i) => (
        <group key={i} ref={(g) => { ends.current[i] = g; }}>
          <mesh><boxGeometry args={[0.022, 0.014, 0.34]} />{ink}</mesh>
          <mesh rotation-y={Math.PI / 4}><boxGeometry args={[0.022, 0.016, 0.26]} />{ink}</mesh>
        </group>
      ))}
    </group>
  );
}

export default function Dimensions() {
  return (
    <>
      <group position={[-2.86, 0.1, 4]} rotation-y={Math.PI / 2}><Line length={4} value={() => plot.a.dimFront} /></group>
      <group position={[4, 0.1, -2.4]}><Line length={3} value={() => plot.a.dimSide} /></group>
    </>
  );
}

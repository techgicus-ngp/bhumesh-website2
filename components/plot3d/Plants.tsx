import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { buildPlants, plantShader, type Order } from './plant-geometry';
import type { Textures } from './textures';

type Props = {
  orders: Order[]; textures: Textures; grow: () => number; density?: number;
};

export default function Plants({ orders, textures: t, grow, density = 1 }: Props) {
  const root = useRef<THREE.Group>(null);
  const m = useMemo(() => {
    const u = { uGrow: { value: 0 }, uTime: { value: 0 } };
    const g = buildPlants(orders, density);
    const make = (geo: THREE.BufferGeometry | null, map: THREE.Texture, cut: boolean, key: string): THREE.Mesh | null => {
      if (!geo) return null;
      const o: THREE.MeshStandardMaterialParameters = cut ? { alphaTest: 0.42, side: THREE.DoubleSide, color: '#f2f6dc' } : { roughness: 0.95 };
      const mat = new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.78, ...o });
      mat.onBeforeCompile = plantShader(u, 0.006, cut);
      mat.customProgramCacheKey = () => `plants-${key}`;
      const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: cut ? map : null, alphaTest: cut ? 0.42 : 0, side: THREE.DoubleSide });
      depth.onBeforeCompile = plantShader(u, 0.006);
      depth.customProgramCacheKey = () => `plants-depth-${key}`;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.customDepthMaterial = depth;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    };
    return { u, meshes: [make(g.wood, t.bark, false, 'wood'), make(g.leaves, t.leaf, true, 'leaf'), make(g.fronds, t.frond, true, 'frond')].filter((x): x is THREE.Mesh => !!x) };
  }, [orders, t, density]);
  useFrame(() => {
    const g = grow();
    m.u.uGrow.value = g;
    if (root.current) root.current.visible = g > 0.004;
  });
  return <group ref={root}>{m.meshes.map((x, i) => <primitive key={i} object={x} />)}</group>;
}

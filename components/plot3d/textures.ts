import { useTexture } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';
import { asset } from '@/lib/asset';

type Name = 'soil-cut' | 'soil-top' | 'concrete' | 'lawn' | 'paver' | 'leaf' | 'frond' | 'tuft' | 'bark';
type Bump = 'soil-cut-n' | 'soil-top-n' | 'concrete-n' | 'lawn-n';

const colour: Name[] = ['soil-cut', 'soil-top', 'concrete', 'lawn', 'paver', 'leaf', 'frond', 'tuft', 'bark'];
const bump: Bump[] = ['soil-cut-n', 'soil-top-n', 'concrete-n', 'lawn-n'];

const list = (phone: boolean) => [
  ...colour.map((n) => asset(`/textures/${phone ? 'm/' : ''}${n}.webp`)),
  ...(phone ? [] : bump.map((n) => asset(`/textures/${n}.webp`))),
];

export type Textures = Record<Name, THREE.Texture> & Partial<Record<Bump, THREE.Texture>>;

/** All ground, road and leaf textures. Phones get half-size images and no surface maps. */
export function usePlotTextures(phone: boolean): Textures {
  const loaded = useTexture(list(phone)) as THREE.Texture[];
  return useMemo(() => {
    const out = {} as Record<string, THREE.Texture>;
    [...colour, ...bump].forEach((name, i) => {
      const t = loaded[i];
      if (!t) return;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = phone ? 4 : 8;
      if (i < colour.length) t.colorSpace = THREE.SRGBColorSpace;
      if (name === 'leaf' || name === 'frond' || name === 'tuft') t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
      t.needsUpdate = true;
      out[name] = t;
    });
    return out as Textures;
  }, [loaded, phone]);
}

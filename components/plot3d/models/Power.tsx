import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { plot } from '../store';

const HIGH = 2.35;
/** x, z, turn. Each pole stands on the paved edge, with its two arms across the road. */
export const LAMPS: [number, number, number][] = [[-2.24, 2.18, 0], [2.68, 2.18, Math.PI / 4], [2.68, -1.78, Math.PI / 2]];

function lampGeometry() {
  const parts: THREE.BufferGeometry[] = [
    new THREE.CylinderGeometry(0.017, 0.033, HIGH, 14).translate(0, HIGH / 2, 0),
    new THREE.CylinderGeometry(0.075, 0.085, 0.035, 20).translate(0, 0.017, 0),
    new THREE.CylinderGeometry(0.044, 0.052, 0.2, 16).translate(0, 0.13, 0),
  ];
  for (const s of [-1, 1]) {
    const arm = new THREE.CatmullRomCurve3([new THREE.Vector3(0, HIGH - 0.12, 0), new THREE.Vector3(0, HIGH + 0.03, s * 0.07), new THREE.Vector3(0, HIGH + 0.14, s * 0.24), new THREE.Vector3(0, HIGH + 0.18, s * 0.4)]);
    parts.push(new THREE.TubeGeometry(arm, 14, 0.012, 8));
    parts.push(new THREE.BoxGeometry(0.085, 0.026, 0.25).rotateX(-s * 0.16).translate(0, HIGH + 0.2, s * 0.5));
  }
  return mergeGeometries(parts.map((g) => { const n = g.index ? g.toNonIndexed() : g; return n; }))!;
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.22, 'rgba(255,255,255,.42)');
  g.addColorStop(0.6, 'rgba(255,255,255,.08)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/** Cable along the paved edge, then three street lights that switch on in order. */
export default function Power() {
  const cable = useRef<THREE.Mesh>(null), tip = useRef<THREE.Sprite>(null);
  const poles = useRef<(THREE.Group | null)[]>([]);
  const m = useMemo(() => {
    const y = 0.148;
    const path = new THREE.CurvePath<THREE.Vector3>();
    const v = (x: number, z: number) => new THREE.Vector3(x, y, z);
    path.add(new THREE.LineCurve3(v(-2.5, 2.08), v(2.44, 2.08)));
    path.add(new THREE.QuadraticBezierCurve3(v(2.44, 2.08), v(2.58, 2.08), v(2.58, 1.94)));
    path.add(new THREE.LineCurve3(v(2.58, 1.94), v(2.58, -2)));
    const tube = new THREE.TubeGeometry(path, 220, 0.022, 10);
    const glow = glowTexture();
    const lit = LAMPS.map(() => new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }));
    const halo = LAMPS.map(() => new THREE.SpriteMaterial({ map: glow, color: '#ffd98a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    const pool = LAMPS.map(() => new THREE.MeshBasicMaterial({ map: glow, color: '#ffcf7a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    return {
      path, tube, glow, lit, halo, pool, lamp: lampGeometry(),
      steel: new THREE.MeshStandardMaterial({ color: '#aeb6bb', roughness: 0.38, metalness: 0.7 }),
      sheath: new THREE.MeshStandardMaterial({ color: '#27313a', roughness: 0.55 }),
      tip: new THREE.SpriteMaterial({ map: glow, color: '#ffd35c', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
      total: tube.index!.count, off: new THREE.Color('#c9ced2'), on: new THREE.Color('#fff1cf'),
    };
  }, []);

  useFrame(() => {
    const { cable: c, lamps } = plot.a;
    if (cable.current) {
      cable.current.visible = c > 0.001;
      m.tube.setDrawRange(0, Math.floor((c * m.total) / 60) * 60);
    }
    if (tip.current) {
      tip.current.visible = c > 0.01 && c < 0.995;
      if (tip.current.visible) m.path.getPointAt(c, tip.current.position);
    }
    LAMPS.forEach((_, i) => {
      const g = poles.current[i];
      if (!g) return;
      // A pole stands up as the cable reaches it, then lights.
      const at = [0.03, 0.52, 0.93][i];
      const up = THREE.MathUtils.smoothstep(c, at, at + 0.07);
      g.visible = up > 0.001;
      g.scale.set(1, Math.max(0.001, 1 - Math.pow(1 - up, 3)), 1);
      const on = THREE.MathUtils.smoothstep(lamps, i, i + 0.6);
      m.lit[i].color.copy(m.off).lerp(m.on, on);
      const night = 0.12 + 0.88 * plot.a.dim;
      m.halo[i].opacity = on * 0.75 * night;
      m.pool[i].opacity = on * 0.42 * plot.a.dim;
    });
  });

  return (
    <group>
      <mesh ref={cable} geometry={m.tube} material={m.sheath} castShadow />
      <sprite ref={tip} material={m.tip} scale={0.5} />
      {LAMPS.map(([x, z, ry], i) => (
        <group key={i} position={[x, 0.13, z]} rotation-y={ry}>
          <group ref={(g) => { poles.current[i] = g; }}>
            <mesh geometry={m.lamp} material={m.steel} castShadow />
            {[-1, 1].map((s) => (
              <group key={s}>
                <mesh position={[0, HIGH + 0.185, s * 0.5]} rotation-x={-s * 0.16} material={m.lit[i]}><boxGeometry args={[0.066, 0.006, 0.2]} /></mesh>
                <sprite position={[0, HIGH + 0.15, s * 0.5]} scale={0.95} material={m.halo[i]} />
              </group>
            ))}
          </group>
          <mesh rotation-x={-Math.PI / 2} position={[0, 0.015, 0.5]} material={m.pool[i]} renderOrder={3}><planeGeometry args={[3.2, 3.2]} /></mesh>
        </group>
      ))}
    </group>
  );
}

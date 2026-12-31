import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { plot } from '../store';
import { buildGarden, plantShader } from '../plant-geometry';
import type { Textures } from '../textures';

/** A steel bar between two points. */
function bar(a: [number, number, number], b: [number, number, number], r: number) {
  const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b);
  const g = new THREE.CylinderGeometry(r, r, p.distanceTo(q), 10);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()));
  const m = p.add(q).multiplyScalar(0.5);
  return g.translate(m.x, m.y, m.z);
}

function Swings() {
  const m = useMemo(() => {
    const h = 0.74, w = 0.62, d = 0.28;
    const frame = [bar([-w, h, 0], [w, h, 0], 0.017)];
    for (const s of [-1, 1]) for (const k of [-1, 1]) frame.push(bar([s * w, h, 0], [s * (w + 0.05), 0, k * d], 0.015));
    for (const s of [-1, 1]) frame.push(bar([s * (w + 0.03), 0.24, -0.19], [s * (w + 0.03), 0.24, 0.19], 0.01));
    const seat: THREE.BufferGeometry[] = [new THREE.BoxGeometry(0.17, 0.014, 0.085).translate(0, -0.56, 0)];
    for (const s of [-1, 1]) seat.push(bar([s * 0.075, 0, 0], [s * 0.075, -0.56, 0], 0.0042));
    return {
      h, frame: mergeGeometries(frame)!, seat: mergeGeometries(seat)!,
      paint: new THREE.MeshStandardMaterial({ color: '#2f5d7c', roughness: 0.42, metalness: 0.35 }),
      rubber: new THREE.MeshStandardMaterial({ color: '#30363a', roughness: 0.7 }),
    };
  }, []);
  return (
    <group>
      <mesh geometry={m.frame} material={m.paint} castShadow />
      {[-0.29, 0.29].map((x, i) => (
        <group key={x} position={[x, m.h, 0]} rotation-x={0.07 - i * 0.16}><mesh geometry={m.seat} material={m.rubber} castShadow /></group>
      ))}
    </group>
  );
}

/** Lawn, trees, hedge and a play area. Soil turns green first, then everything grows to full height. */
export default function Garden({ phone, textures: t }: { phone: boolean; textures: Textures }) {
  const root = useRef<THREE.Group>(null), play = useRef<THREE.Group>(null), path = useRef<THREE.Mesh>(null), turf = useRef<THREE.Mesh>(null);
  const m = useMemo(() => {
    const u = { uGrow: { value: 0 }, uTime: { value: 0 } };
    const g = buildGarden(phone);
    const plant = (map: THREE.Texture, wind: number, o: THREE.MeshStandardMaterialParameters) => {
      const mat = new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.78, ...o });
      mat.onBeforeCompile = plantShader(u, wind, !!o.alphaTest);
      mat.customProgramCacheKey = () => `plant-${wind}-${!!o.alphaTest}`;
      const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: o.alphaTest ? map : null, alphaTest: o.alphaTest ?? 0, side: THREE.DoubleSide });
      depth.onBeforeCompile = plantShader(u, wind);
      depth.customProgramCacheKey = () => `plant-depth-${wind}-${!!o.alphaTest}`;
      return { mat, depth };
    };
    const cut = { alphaTest: 0.42, side: THREE.DoubleSide } as const;
    const wind = 0.006;
    const lawnMap = t.lawn.clone();
    lawnMap.repeat.set(2.1, 1.65);
    const lawnBump = t['lawn-n']?.clone();
    lawnBump?.repeat.set(2.1, 1.65);
    const lawn = new THREE.MeshStandardMaterial({ map: lawnMap, normalMap: lawnBump ?? null, color: new THREE.Color(1.18, 1.16, 1.0), roughness: 0.95 });
    lawn.onBeforeCompile = (s) => {
      s.uniforms.uGrow = u.uGrow;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ = position.xy;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>
          varying vec2 vQ; uniform float uGrow;
          float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }
          float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
            return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          float patch_ = vn(vQ * 1.6) * 0.55 + vn(vQ * 5.0) * 0.28 + vn(vQ * 38.0) * 0.17;
          float green_ = uGrow * 2.1 - patch_ * 1.05;
          if (green_ < 0.0) discard;
          diffuseColor.rgb = mix(diffuseColor.rgb * vec3(1.15, 1.02, 0.62), diffuseColor.rgb, smoothstep(0.0, 0.45, green_));`);
    };
    const pav = t.paver.clone();
    pav.repeat.set(0.9, 1.5);
    pav.rotation = Math.PI / 2;
    return {
      u, g, lawn,
      bark: plant(t.bark, wind, { roughness: 0.95 }),
      leaf: plant(t.leaf, wind, { ...cut, color: '#f2f6dc' }),
      frond: plant(t.frond, wind * 1.6, { ...cut, color: '#f4f6da' }),
      tuft: plant(t.tuft, wind * 3, { ...cut, color: '#eef2d2' }),
      paver: new THREE.MeshStandardMaterial({ map: pav, roughness: 0.92 }),
      sand: new THREE.MeshStandardMaterial({ map: t['soil-top'], color: '#f3dcb4', emissive: '#c9a56d', emissiveIntensity: 0.22, roughness: 1 }),
      root: new THREE.MeshStandardMaterial({ map: t['soil-top'], color: '#b8a48a', roughness: 1 }),
      wood: new THREE.MeshStandardMaterial({ color: '#8a6444', roughness: 0.7 }),
      bench: mergeGeometries([
        ...[-0.045, 0, 0.045].map((z) => new THREE.BoxGeometry(0.46, 0.012, 0.036).translate(0, 0.15, z)),
        ...[0.2, 0.245].map((y) => new THREE.BoxGeometry(0.46, 0.034, 0.01).translate(0, y, -0.075)),
        ...[-0.18, 0.18].flatMap((x) => [new THREE.BoxGeometry(0.014, 0.15, 0.1).translate(x, 0.075, 0), new THREE.BoxGeometry(0.014, 0.12, 0.012).translate(x, 0.2, -0.066)]),
      ])!,
    };
  }, [phone, t]);

  useFrame(() => {
    const g = plot.a.grow;
    m.u.uGrow.value = g;
    if (root.current) root.current.visible = g > 0.002;
    if (turf.current) turf.current.visible = g > 0.85;
    if (path.current) path.current.scale.y = Math.max(0.001, THREE.MathUtils.smoothstep(g, 0.05, 0.4));
    if (play.current) play.current.scale.setScalar(Math.max(0.001, 1 - Math.pow(1 - THREE.MathUtils.clamp((g - 0.45) / 0.4, 0, 1), 3)));
  });

  return (
    <group ref={root}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.03} material={m.lawn} receiveShadow><planeGeometry args={[4.82, 3.82]} /></mesh>
      <mesh ref={turf} position-y={-0.012} material={m.root} castShadow><boxGeometry args={[4.82, 0.08, 3.82]} /></mesh>
      <mesh ref={path} rotation-x={-Math.PI / 2} position={[0, 0.038, 1.9]} material={m.paver} receiveShadow>
        <planeGeometry args={[0.86, 1.75]} onUpdate={(g) => { if (!g.userData.moved) { g.translate(0, 0.875, 0); g.userData.moved = true; } }} />
      </mesh>
      <group ref={play} position={[0.95, 0.03, -0.42]}>
        <mesh rotation-x={-Math.PI / 2} position-y={0.009} material={m.sand} receiveShadow><circleGeometry args={[0.8, 48]} /></mesh>
        <mesh rotation-x={-Math.PI / 2} position-y={0.013} receiveShadow><ringGeometry args={[0.78, 0.83, 64]} /><meshStandardMaterial color="#d9d6cf" roughness={0.9} /></mesh>
        <group rotation-y={0.35} position-y={0.01}><Swings /></group>
      </group>
      <group position={[-0.72, 0.03, 0.62]} rotation-y={Math.PI / 2}><mesh geometry={m.bench} material={m.wood} castShadow /></group>
      <mesh geometry={m.g.wood} material={m.bark.mat} customDepthMaterial={m.bark.depth} castShadow receiveShadow />
      <mesh geometry={m.g.leaves} material={m.leaf.mat} customDepthMaterial={m.leaf.depth} castShadow receiveShadow />
      <mesh geometry={m.g.fronds} material={m.frond.mat} customDepthMaterial={m.frond.depth} castShadow receiveShadow />
      <mesh geometry={m.g.grass} material={m.tuft.mat} receiveShadow />
    </group>
  );
}

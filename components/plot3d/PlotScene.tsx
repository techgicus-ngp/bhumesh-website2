'use client';
import { SoftShadows } from '@react-three/drei';
import { Canvas, invalidate, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { PlotLayer } from '@/data/copy';
import { reducedMotion } from '@/lib/device';
import { gsap } from '@/lib/gsap';
import Anchors from './Anchors';
import { intro, play, stop } from './choreography';
import Ground from './Ground';
import Dimensions from './models/Dimensions';
import Garden from './models/Garden';
import House from './models/House';
import Kerbs from './models/Kerbs';
import { DrainPipe, WaterPipe } from './models/Pipes';
import Plot from './models/Plot';
import Power from './models/Power';
import Roads from './models/Roads';
import { plot, type LayerHeights } from './store';
import { usePlotTextures } from './textures';

const draw = () => invalidate();
const DAY = new THREE.Color(1, 0.9, 0.76), DUSK = new THREE.Color(0.5, 0.62, 1);

/** Camera and light. Runs first in every frame. */
function Stage({ phone }: { phone: boolean }) {
  const { camera, size, scene, gl } = useThree();
  const sun = useRef<THREE.DirectionalLight>(null);
  useFrame(() => {
    const { view: v, turn, a } = plot, c = camera as THREE.PerspectiveCamera, l = sun.current!, wide = size.width >= 1024;
    const around = THREE.MathUtils.degToRad(v.around + turn.around), above = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(v.above + turn.above, 2, 68));
    // Narrow frames need more distance to keep the whole plot in view.
    const d = v.distance * Math.max(1, (wide ? 1.72 : 1.22) / (size.width / size.height));
    c.position.set(v.tx + Math.sin(around) * Math.cos(above) * d, v.ty + Math.sin(above) * d, v.tz + Math.cos(around) * Math.cos(above) * d);
    c.lookAt(v.tx, v.ty, v.tz);
    // On wide screens the canvas fills the whole section and the picture moves right, beside the words.
    if (wide) c.setViewOffset(size.width, size.height, -0.17 * size.width, 0, size.width, size.height); else c.clearViewOffset();
    c.updateMatrixWorld();
    l.color.copy(DAY).lerp(DUSK, a.dim);
    l.intensity = 3.3 - 2.7 * a.dim;
    scene.environmentIntensity = 0.62 - 0.46 * a.dim;
  }, -3);

  // Soft light from a clear sky, warm on the side of the sun.
  useEffect(() => {
    const room = new THREE.Scene();
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: 'varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vD;
        void main() {
          vec3 d = normalize(vD);
          vec3 c = mix(vec3(1.12, 1.08, 1.0), vec3(0.52, 0.68, 0.9), smoothstep(0.0, 0.8, d.y));
          c = mix(c, vec3(0.6, 0.56, 0.5), smoothstep(0.02, -0.25, d.y));
          float s = max(dot(d, normalize(vec3(-7.0, 8.6, 6.2))), 0.0);
          c += vec3(1.0, 0.88, 0.7) * (pow(s, 40.0) * 5.0 + pow(s, 6.0) * 0.5);
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    const ball = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), m);
    room.add(ball);
    const pm = new THREE.PMREMGenerator(gl), env = pm.fromScene(room, 0.03);
    scene.environment = env.texture;
    draw();
    return () => { scene.environment = null; env.dispose(); pm.dispose(); m.dispose(); ball.geometry.dispose(); };
  }, [gl, scene]);

  const map = phone ? 1024 : 2048;
  return (
    <directionalLight ref={sun} castShadow position={[-9.2, 12.4, 9.6]} shadow-mapSize={[map, map]} shadow-bias={-0.0004} shadow-normalBias={0.025}>
      <orthographicCamera attach="shadow-camera" args={[-11, 11, 11, -11, 0.5, 44]} />
    </directionalLight>
  );
}

function Layer({ name, children }: { name: keyof LayerHeights; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => { if (ref.current) ref.current.position.y = plot.y[name]; });
  return <group ref={ref}>{children}</group>;
}

function Model({ layer, phone, onReady }: { layer: PlotLayer; phone: boolean; onReady: () => void }) {
  const t = usePlotTextures(phone);
  const { gl, scene, camera } = useThree();
  const first = useRef(true), now = useRef(layer);
  now.current = layer;

  useEffect(() => {
    // Shaders and textures go to the graphics card before the first motion, to avoid a stutter.
    let on = true;
    Object.values(t).forEach((x) => gl.initTexture(x));
    const go = () => {
      if (!on) return;
      onReady();
      first.current = false;
      if (now.current === 'home' && !reducedMotion()) intro(draw); else play(now.current, draw, reducedMotion());
    };
    gl.compileAsync(scene, camera).then(go, go);
    return () => { on = false; stop(); };
  }, [t, gl, scene, camera, onReady]);
  useEffect(() => { if (!first.current) play(layer, draw, reducedMotion()); }, [layer]);

  return (
    <>
      <Stage phone={phone} />
      {!phone && <SoftShadows size={18} samples={12} focus={0.5} />}
      <Ground textures={t} />
      <Layer name="soil"><Plot textures={t} /></Layer>
      <Layer name="kerb"><Kerbs textures={t} /></Layer>
      <Layer name="road"><Roads textures={t} /><Dimensions /></Layer>
      <Layer name="water"><WaterPipe /></Layer>
      <Layer name="drain"><DrainPipe textures={t} /></Layer>
      <Layer name="power"><Power /></Layer>
      <Layer name="green"><Garden phone={phone} textures={t} /><House phone={phone} textures={t} /></Layer>
      <Anchors />
    </>
  );
}

/**
 * The live scene. It draws only while something moves, so an idle page costs nothing.
 * Dragging sideways turns the plot. On touch screens a vertical swipe still scrolls the page.
 */
export default function PlotScene({ layer, phone, onReady, onFail }: { layer: PlotLayer; phone: boolean; onReady: () => void; onFail: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const top = phone ? 1.5 : 1.75;
  const dpr = useMemo(() => Math.min(window.devicePixelRatio || 1, top), [top]);

  useLayoutEffect(() => {
    const el = box.current!;
    let from: { x: number; y: number; around: number; above: number } | null = null;
    const to = (around: number, above: number) => gsap.to(plot.turn, { around: gsap.utils.clamp(-75, 75, around), above: gsap.utils.clamp(-16, 26, above), duration: reducedMotion() ? 0 : 0.7, ease: 'power3.out', overwrite: true, onUpdate: draw });
    const down = (e: PointerEvent) => { if (e.button) return; from = { x: e.clientX, y: e.clientY, ...plot.turn }; el.setPointerCapture(e.pointerId); el.dataset.held = ''; };
    const move = (e: PointerEvent) => { if (from) to(from.around - (e.clientX - from.x) * 0.24, from.above + (e.pointerType === 'mouse' ? (e.clientY - from.y) * 0.12 : 0)); };
    const up = () => { from = null; delete el.dataset.held; };
    const key = (e: KeyboardEvent) => { const d = { ArrowLeft: 15, ArrowRight: -15 }[e.key]; if (d) { e.preventDefault(); to(plot.turn.around + d, plot.turn.above); } };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('keydown', key);
    return () => { gsap.killTweensOf(plot.turn); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.removeEventListener('keydown', key); };
  }, []);

  return (
    <>
      <Canvas
        shadows={phone ? 'percentage' : 'soft'} dpr={dpr} frameloop="demand"
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 0.94 }}
        camera={{ fov: 26, near: 0.5, far: 120 }}
        onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onFail(); }, { once: true })}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <Suspense fallback={null}><Model layer={layer} phone={phone} onReady={onReady} /></Suspense>
      </Canvas>
      <div ref={box} tabIndex={0} role="application" data-cursor="Drag" aria-label="3D model of a plot. Use the left and right arrow keys to turn it." className="absolute inset-0 cursor-grab touch-pan-y select-none data-[held]:cursor-grabbing lg:left-[38%]" />
    </>
  );
}

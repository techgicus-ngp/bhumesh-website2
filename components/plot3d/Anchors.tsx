import { useFrame, useThree } from '@react-three/fiber';
import { useMemo } from 'react';
import * as THREE from 'three';
import { anchors, plot } from './store';

/** Corners of each layer. The label line starts from whichever corner is furthest right on screen. */
const LAYERS: { key: string; at: () => number; pts: [number, number, number][] }[] = [
  { key: 'green', at: () => plot.y.green, pts: [[2.4, 0.05, 1.9], [2.4, 0.05, -1.9], [-2.4, 0.05, 1.9]] },
  { key: 'power', at: () => plot.y.power, pts: [[2.68, 0.16, 2.1], [2.58, 0.16, -1.7], [-2.24, 0.16, 2.18]] },
  { key: 'boundary', at: () => plot.y.kerb, pts: [[2.5, 0.1, 2], [2.5, 0.1, -2]] },
  { key: 'roads', at: () => plot.y.road, pts: [[5.5, 0.05, 6], [5.5, 0.05, -2]] },
  { key: 'water', at: () => plot.y.water, pts: [[2.5, -1.36, 0.55]] },
  { key: 'drainage', at: () => plot.y.drain, pts: [[5.55, -0.6, 4]] },
];

/** Moves the HTML labels, so that the words stay real text. */
export default function Anchors() {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const show = plot.a.labels;
    const project = (x: number, y: number, z: number) => {
      v.set(x, y, z).project(camera);
      return [((v.x + 1) / 2) * size.width, ((1 - v.y) / 2) * size.height] as const;
    };
    if (show > 0.001) {
      const phone = size.width < 600;
      const gap = phone ? 30 : 42;
      const right = size.width - Math.max(size.width * (phone ? 0.03 : 0.045), 12);
      const rows = LAYERS.map((l) => {
        const best = l.pts.map((p) => project(p[0], p[1] + l.at(), p[2])).reduce((a, b) => (b[0] > a[0] ? b : a));
        return { key: l.key, x: best[0], y: best[1], ty: best[1] };
      }).sort((a, b) => a.y - b.y);
      for (let i = 1; i < rows.length; i++) rows[i].ty = Math.max(rows[i].ty, rows[i - 1].ty + gap);
      rows.forEach((r, i) => {
        const a = anchors.get(r.key);
        if (!a) return;
        const t = THREE.MathUtils.clamp(show * 1.9 - i * 0.18, 0, 1);
        const w = a.el.offsetWidth;
        const left = right - w;
        a.el.style.opacity = `${THREE.MathUtils.clamp(t * 2 - 1, 0, 1)}`;
        a.el.style.transform = `translate3d(${left}px, ${r.ty}px, 0) translateY(-50%)`;
        if (a.line) {
          const ex = left - 10;
          a.line.setAttribute('x1', `${r.x}`); a.line.setAttribute('y1', `${r.y}`);
          a.line.setAttribute('x2', `${r.x + (ex - r.x) * t}`); a.line.setAttribute('y2', `${r.y + (r.ty - r.y) * t}`);
          a.line.style.opacity = t > 0.01 ? '1' : '0';
        }
      });
    } else for (const l of LAYERS) {
      const a = anchors.get(l.key);
      if (a) { a.el.style.opacity = '0'; if (a.line) a.line.style.opacity = '0'; }
    }
    const dims: [string, number, [number, number, number]][] = [
      ['dim40', plot.a.dimFront, [-3.05, 0.1, 4]],
      ['dim30', plot.a.dimSide, [4, 0.1, -2.62]],
    ];
    for (const [key, on, p] of dims) {
      const a = anchors.get(key);
      if (!a) continue;
      a.el.style.opacity = `${THREE.MathUtils.clamp(on * 2.5 - 1.5, 0, 1)}`;
      if (on > 0.01) {
        const [px, y] = project(p[0], p[1] + plot.y.road, p[2]);
        const w = a.el.offsetWidth;
        const x = key === 'dim40' ? Math.max(px, w + 8) : THREE.MathUtils.clamp(px, w / 2 + 8, size.width - w / 2 - 8);
        a.el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(${key === 'dim40' ? '-100%' : '-50%'}, ${key === 'dim40' ? '-50%' : '-120%'})`;
      }
    }
  });
  return null;
}

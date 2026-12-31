import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type V3 = [number, number, number];
type Opt = { rx?: number; ry?: number; rz?: number; seg?: number };

/** Builds one mesh out of many coloured parts, so a whole model costs a single draw call. */
export class Kit {
  private parts: THREE.BufferGeometry[] = [];

  geo(g: THREE.BufferGeometry, color: string, at: V3 = [0, 0, 0], o: Opt = {}) {
    let n = g.index ? g.toNonIndexed() : g;
    if (o.rx || o.ry || o.rz) n = n.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0)));
    n.translate(...at);
    const c = new THREE.Color(color), count = n.attributes.position.count;
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) col.set([c.r, c.g, c.b], i * 3);
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', n.attributes.position);
    out.setAttribute('normal', n.attributes.normal);
    out.setAttribute('uv', n.attributes.uv ?? new THREE.BufferAttribute(new Float32Array(count * 2), 2));
    out.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.parts.push(out);
    return this;
  }
  /** Box standing on y. */
  box(w: number, h: number, d: number, x: number, y: number, z: number, color: string, o?: Opt) {
    return this.geo(new THREE.BoxGeometry(w, h, d), color, [x, y + h / 2, z], o);
  }
  cyl(top: number, bottom: number, h: number, x: number, y: number, z: number, color: string, o: Opt = {}) {
    return this.geo(new THREE.CylinderGeometry(top, bottom, h, o.seg ?? 20), color, [x, y + h / 2, z], o);
  }
  /** Steel bar between two points. */
  bar(a: V3, b: V3, r: number, color: string) {
    const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b);
    const g = new THREE.CylinderGeometry(r, r, p.distanceTo(q), 8);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()));
    const m = p.add(q).multiplyScalar(0.5);
    return this.geo(g, color, [m.x, m.y, m.z]);
  }
  build() {
    const g = mergeGeometries(this.parts)!;
    this.parts = [];
    return g;
  }
}

export const paint = (o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, ...o });

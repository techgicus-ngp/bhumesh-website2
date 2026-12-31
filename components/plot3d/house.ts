import { Kit } from './kit';

const WALL = '#f3f1ec', SHADE = '#dedbd3', GLASS = '#24323d', WOOD = '#8a5a3a', STONE = '#a99f92';

/**
 * A modern white home like the ones on the client's sites, in the order it is built.
 * Each part comes with the height it rises from.
 */
export function houseParts() {
  const win = (k: Kit, w: number, h: number, x: number, y: number, z: number, turn = false, bars = 3) => {
    const [a, b] = turn ? [0.03, w] : [w, 0.03];
    k.box(a + (turn ? 0 : 0.05), h + 0.05, b + (turn ? 0.05 : 0), x, y - 0.025, z, SHADE);
    k.box(turn ? 0.045 : w, h, turn ? w : 0.045, x, y, z, GLASS);
    for (let i = 1; i < bars; i++) k.box(turn ? 0.06 : 0.012, h, turn ? 0.012 : 0.06, turn ? x : x - w / 2 + (w * i) / bars, y, turn ? z - w / 2 + (w * i) / bars : z, SHADE);
  };
  return [
    { from: -0.3, geo: new Kit().box(2.95, 0.12, 2.35, 0, 0, -0.1, STONE).box(1.0, 0.07, 0.5, 0.55, 0, 1.3, SHADE).box(0.8, 0.12, 0.3, 0.55, 0, 1.15, SHADE).build() },
    { from: 1.6, geo: (() => { const k = new Kit().box(2.7, 1.0, 2.1, 0, 0.12, -0.1, WALL).box(1.0, 0.95, 0.55, -0.85, 0.12, 1.1, WALL);
      win(k, 0.72, 0.46, -0.85, 0.46, 1.385); win(k, 0.5, 0.6, 1.0, 0.36, 0.955); win(k, 0.7, 0.42, 1.355, 0.48, -0.4, true); win(k, 0.7, 0.42, -1.355, 0.48, -0.35, true);
      k.box(0.36, 0.74, 0.05, 0.45, 0.12, 0.96, WOOD).box(0.02, 0.14, 0.03, 0.58, 0.46, 0.99, '#d9d3c4'); return k.build(); })() },
    { from: 1.8, geo: new Kit().box(3.0, 0.09, 2.45, 0, 1.12, -0.02, SHADE).box(1.12, 0.06, 0.62, 0.55, 1.0, 1.2, SHADE).bar([1.02, 0.07, 1.44], [1.02, 1.0, 1.44], 0.03, WALL).bar([0.08, 0.07, 1.44], [0.08, 1.0, 1.44], 0.03, WALL).build() },
    { from: 1.9, geo: (() => { const k = new Kit().box(1.75, 0.92, 1.9, 0.45, 1.21, -0.18, WALL);
      win(k, 0.95, 0.5, 0.5, 1.45, 0.78, false, 4); win(k, 0.6, 0.42, 1.335, 1.5, -0.4, true);
      k.box(0.05, 0.3, 1.9, -1.42, 1.21, 0.1, WALL).box(1.0, 0.3, 0.05, -0.95, 1.21, 1.15, WALL).box(0.36, 0.78, 0.04, -0.43, 1.21, 0.1, GLASS, { ry: Math.PI / 2 }); return k.build(); })() },
    { from: 1.5, geo: new Kit().box(1.98, 0.09, 2.15, 0.45, 2.13, -0.16, SHADE).box(1.9, 0.12, 0.05, 0.45, 2.22, 0.86, WALL).box(0.05, 0.12, 2.0, 1.4, 2.22, -0.16, WALL).cyl(0.14, 0.14, 0.24, 0.0, 2.22, -0.75, '#d8b24a').build() },
  ];
}

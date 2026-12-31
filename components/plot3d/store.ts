/**
 * One mutable object that the timelines write and the 3D scene reads once per frame, so React never renders during motion.
 * Units: 1 unit is 10 feet. The plot is 50 x 40 ft, between a 40 ft and a 30 ft road.
 */
export type View = { /** The point the camera looks at. */ tx: number; ty: number; tz: number; /** Angle around it and above the ground, in degrees. */ around: number; above: number; distance: number };
/** Height of each layer above its resting place. */
export type LayerHeights = { drain: number; water: number; soil: number; road: number; kerb: number; power: number; green: number };

export const plot = {
  y: { drain: 0, water: 0, soil: 0, road: 0, kerb: 0, power: 0, green: 0 } as LayerHeights,
  /** How far each part is built, 0 to 1. `lamps` runs to 3, one for each street light. `dim` is dusk. */
  a: { outline: 0, soil: 0, kerb: 0, roadFront: 0, roadSide: 0, dimFront: 0, dimSide: 0, trench: 0, water: 0, pulse: 0, drain: 0, cable: 0, lamps: 0, grow: 0, labels: 0, gate: 0, dim: 0, house: 0 },
  /** The light that runs once through the water pipe. */
  flow: 0,
  view: { tx: 0.8, ty: 0.4, tz: 0.8, around: 52, above: 34, distance: 30 } as View,
  /** What the visitor adds by dragging, in degrees. */
  turn: { around: 0, above: 0 },
};

/** HTML labels that follow a 3D point. */
export type Anchor = { el: HTMLElement; line?: SVGLineElement | null };
export const anchors = new Map<string, Anchor>();

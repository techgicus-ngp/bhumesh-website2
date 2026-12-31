import type { PlotLayer } from '@/data/copy';
import { gsap } from '@/lib/gsap';
import { plot, type LayerHeights, type View } from './store';

const flat = (v: number): LayerHeights => ({ drain: v, water: v, soil: v, road: v, kerb: v, power: v, green: v });
const LIFT = 2.4;

type State = { y: LayerHeights; a: Partial<typeof plot.a>; view: View; /** Built again from nothing each time, so the visitor sees what this layer is. */ replay?: (keyof typeof plot.a)[] };
const built = { outline: 1, soil: 1, kerb: 1, gate: 1, roadFront: 1, roadSide: 1 };
const none = { dimFront: 0, dimSide: 0, trench: 0, water: 0, pulse: 0, drain: 0, cable: 0, lamps: 0, grow: 0, labels: 0, dim: 0, house: 0 };

/** The plot as it stands for each choice in the list. */
export const STATES: Record<PlotLayer, State> = {
  home: { y: flat(0), a: { ...none, ...built, cable: 1, house: 1 }, view: { tx: 0.9, ty: 0.65, tz: 0.9, around: 33, above: 21, distance: 22.5 } },
  boundary: { y: flat(0.55), a: { ...none, ...built, roadFront: 0, roadSide: 0 }, view: { tx: 0, ty: 0.4, tz: 0, around: 30, above: 34, distance: 17 }, replay: ['kerb', 'gate'] },
  roads: { y: flat(0.55), a: { ...none, ...built, dimFront: 1, dimSide: 1 }, view: { tx: 1.2, ty: 0.3, tz: 1.6, around: 34, above: 36, distance: 24.5 }, replay: ['roadFront', 'roadSide', 'dimFront', 'dimSide'] },
  water: { y: flat(LIFT), a: { ...none, ...built, water: 1, pulse: 1 }, view: { tx: 1.1, ty: 1.35, tz: 1.2, around: 36, above: 3.5, distance: 22 }, replay: ['water'] },
  drainage: { y: flat(LIFT), a: { ...none, ...built, water: 1, drain: 1, trench: 1 }, view: { tx: 1.5, ty: 1.35, tz: 2.2, around: 15, above: 4, distance: 22 }, replay: ['drain'] },
  power: { y: flat(0), a: { ...none, ...built, cable: 1, lamps: 3, dim: 1 }, view: { tx: 1.2, ty: 0.9, tz: 1.5, around: 27, above: 17, distance: 24 }, replay: ['cable', 'lamps'] },
  green: { y: flat(0), a: { ...none, ...built, cable: 1, grow: 1 }, view: { tx: 0.7, ty: 0.6, tz: 0.8, around: 12, above: 24, distance: 20 }, replay: ['grow'] },
  all: { y: { drain: 1, water: 1.95, soil: 2.95, road: 3.7, kerb: 4.35, power: 4.95, green: 5.95 }, a: { ...none, ...built, water: 1, drain: 1, cable: 1, grow: 1, labels: 1 }, view: { tx: 2.3, ty: 3.9, tz: 1.6, around: -28, above: 14, distance: 33 } },
};

let running: gsap.core.Timeline | null = null;

/** Moves the plot from whatever it is now to the chosen state. */
export function play(layer: PlotLayer, draw: () => void, calm: boolean) {
  running?.kill();
  const s = STATES[layer], { a, y, view, turn } = plot;
  if (calm) {
    Object.assign(y, s.y); Object.assign(a, s.a); Object.assign(view, s.view); Object.assign(turn, { around: 0, above: 0 });
    draw();
    return;
  }
  const tl = gsap.timeline({ onUpdate: draw, defaults: { duration: 1.3, ease: 'power2.inOut' } });
  running = tl;
  const again = s.replay ?? [];
  const now = Object.fromEntries(Object.entries(s.a).filter(([k]) => !again.includes(k as keyof typeof a)));
  tl.to(y, s.y, 0).to(view, { ...s.view, duration: 1.5 }, 0).to(turn, { around: 0, above: 0 }, 0);
  // What does not belong to the choice leaves first.
  tl.to(a, { ...now, duration: 1.1 }, 0);
  again.forEach((k, i) => {
    const late = k.startsWith('dim') && k !== 'dim';
    tl.to(a, { [k]: 0, duration: 0.35, ease: 'power1.in' }, 0);
    tl.to(a, { [k]: s.a[k], duration: late ? 0.8 : k === 'grow' || k === 'drain' ? 2.2 : 1.7, ease: k === 'drain' || k === 'cable' || k === 'grow' ? 'none' : 'power1.inOut' }, late ? 2.4 : 0.75 + (i ? 0.25 : 0) + (k === 'lamps' ? 1.1 : 0));
  });
  if (layer === 'water') tl.fromTo(plot, { flow: 0 }, { flow: 1, duration: 2.6, ease: 'none' }, 2.2).to(a, { pulse: 0, duration: 0.3 }, 4.6);
}

/** The first time the section is seen: a line on the land becomes a plot, and the plot becomes a home. */
export function intro(draw: () => void) {
  const s = STATES.home, { a, view } = plot;
  Object.assign(a, { ...none, outline: 0, soil: 0, kerb: 0, gate: 0, roadFront: 0, roadSide: 0 });
  running = gsap.timeline({ onUpdate: draw })
    .to(view, { ...s.view, duration: 4.6, ease: 'power2.inOut' }, 0)
    .to(a, { outline: 1, duration: 1.2, ease: 'power1.inOut' }, 0.1)
    .to(a, { soil: 1, duration: 1, ease: 'none' }, 0.8)
    .to(a, { kerb: 1, gate: 1, duration: 1.4, ease: 'none' }, 1.3)
    .to(a, { roadFront: 1, roadSide: 1, duration: 1.6, ease: 'power1.inOut' }, 1.5)
    .to(a, { cable: 1, duration: 1.2, ease: 'none' }, 2.5)
    .to(a, { house: 1, duration: 2.4, ease: 'none' }, 2.4);
}
export const stop = () => { running?.kill(); running = null; };

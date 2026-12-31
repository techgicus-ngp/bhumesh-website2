/** Turns latitude and longitude into kilometres on a flat map of Nagpur, so distances on the map are true to scale. */
const LAT0 = 21.215, LON0 = 78.878;
const KM_LON = 111.32 * Math.cos((21.03 * Math.PI) / 180), KM_LAT = 110.7;
/** Size of the map in kilometres. */
export const MAP_W = 31, MAP_H = 39.4;
export const toKm = (lat: number, lon: number): [number, number] => [(lon - LON0) * KM_LON, (LAT0 - lat) * KM_LAT];

/** A smooth line through all points (Catmull-Rom). */
export function smoothPath(points: [number, number][]) {
  const f = (v: number) => v.toFixed(2);
  return points.slice(1).reduce((d, p, i) => {
    const a = points[Math.max(0, i - 1)], b = points[i], c = points[Math.min(points.length - 1, i + 2)];
    return `${d}C${f(b[0] + (p[0] - a[0]) / 6)} ${f(b[1] + (p[1] - a[1]) / 6)} ${f(p[0] - (c[0] - b[0]) / 6)} ${f(p[1] - (c[1] - b[1]) / 6)} ${f(p[0])} ${f(p[1])}`;
  }, `M${f(points[0][0])} ${f(points[0][1])}`);
}

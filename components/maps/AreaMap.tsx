import { areas, landmarks, routes } from '@/data/places';
import { MAP_H, MAP_W, smoothPath, toKm } from '@/lib/geo';

const line = routes.map((r) => ({ name: r.name, d: smoothPath(r.path.map(([a, b]) => toKm(a, b))) }));
const NAME: Record<string, { x: number; y: number; r?: number }> = {
  'Wardha Road': { x: 22, y: 8 }, 'Outer Ring Road': { x: 21.8, y: 3.4 }, 'Samruddhi Mahamarg': { x: 5.2, y: 27.4, r: -42 },
};
const LEFT = ['Isasani', 'Dongargaon', 'Gotal Panjari'];
const MARK_LEFT = ['MIHAN', 'IIIT Nagpur'];

/**
 * A drawn map in true scale: every pin stands at its latitude and longitude. Roads are simplified.
 * `focus` moves the view to one area. `mini` is the small version for lists, without names.
 */
export default function AreaMap({ focus, mini, onPick, className = '' }: { focus?: string | null; mini?: boolean; onPick?: (area: string) => void; className?: string }) {
  const at = areas.find((a) => a.name === focus);
  const [fx, fy] = at ? toKm(at.lat, at.lon) : [MAP_W / 2, MAP_H / 2];
  const k = mini || !at ? 1 : onPick ? 1.55 : 1;
  const box = mini ? `${fx - 7.5} ${fy - 7.5} 15 15` : `-2.4 -1 ${MAP_W + 4.4} ${MAP_H + 2}`;
  return (
    <svg viewBox={box} className={`block h-full w-full ${onPick ? 'overflow-visible' : ''} ${className}`} preserveAspectRatio="xMidYMid meet" role={mini ? undefined : 'img'} aria-hidden={mini || undefined} aria-label={mini ? undefined : `Map of the areas ${areas.map((a) => a.name).join(', ')} with ${routes.map((r) => r.name).join(', ')} and the landmarks ${landmarks.map((l) => l.name).join(', ')}.`}>
      <g style={{ transform: k === 1 ? 'none' : `translate(${MAP_W / 2 - fx * k}px, ${MAP_H / 2 - fy * k}px) scale(${k})`, transition: 'transform 900ms cubic-bezier(0.45, 0, 0.2, 1)' }}>
        {!mini && <g stroke="#10263B" strokeOpacity=".07" strokeWidth=".04">{Array.from({ length: 25 }, (_, i) => <path key={i} d={`M${(i - 9) * 5} -45V85M-45 ${(i - 9) * 5}H80`} />)}</g>}
        {line.map((r) => <g key={r.name} fill="none" strokeLinecap="round"><path d={r.d} stroke="#C9B494" strokeWidth={mini ? 1 : 0.62} /><path d={r.d} stroke="#FFFDF9" strokeWidth={mini ? 0.62 : 0.4} /></g>)}
        {!mini && line.map((r) => { const n = NAME[r.name]; return <text key={r.name} transform={`translate(${n.x} ${n.y}) rotate(${n.r ?? 0})`} fontSize=".78" fill="#242A2E" fillOpacity=".85" className="font-sans">{r.name}</text>; })}
        {!mini && landmarks.map((l) => { const [x, y] = toKm(l.lat, l.lon), left = MARK_LEFT.includes(l.name); return <g key={l.name}><rect x={x - 0.22} y={y - 0.22} width=".44" height=".44" fill="#10263B" /><text x={x + (left ? -0.6 : 0.6)} y={y + 0.27} textAnchor={left ? 'end' : 'start'} fontSize=".8" fontWeight="600" fill="#10263B" className="font-sans">{l.name}</text></g>; })}
        {areas.map((a) => {
          const [x, y] = toKm(a.lat, a.lon), on = a.name === focus, left = LEFT.includes(a.name);
          if (mini) return on ? <g key={a.name}><circle cx={x} cy={y} r="1.9" fill="#B66C4E" fillOpacity=".25" /><circle cx={x} cy={y} r=".85" fill="#9A5439" /></g> : null;
          return (
            <g key={a.name} onClick={onPick && (() => onPick(a.name))} className={onPick ? 'group cursor-pointer' : undefined} style={{ opacity: at && !on ? 0.55 : 1, transition: 'opacity 500ms' }}>
              <circle cx={x} cy={y} r="1.5" fill="#B66C4E" fillOpacity={on ? 0.28 : 0.001} style={{ transition: 'fill-opacity 400ms' }} className="group-hover:[fill-opacity:.2]" />
              <circle cx={x} cy={y} r=".46" fill="#9A5439" stroke="#F8F6F1" strokeWidth=".14" />
              <text x={x + (left ? -0.85 : 0.85)} y={y + 0.36} textAnchor={left ? 'end' : 'start'} fontSize="1.22" fill="#9A5439" className="font-display" style={{ paintOrder: 'stroke', stroke: '#EDE5D9', strokeWidth: 0.34, strokeLinejoin: 'round' }}>{a.name}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

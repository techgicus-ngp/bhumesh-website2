'use client';
import { useState } from 'react';
import { amenities, distances } from '@/data/copy';

type Lens = 'scale' | 'amenities' | 'reach';

const AMENITY_GROUPS = [
  {
    name: 'Sports & Active Grounds',
    items: ['Football ground', 'Cricket turf', 'Basketball court', 'Badminton court'],
  },
  {
    name: 'Clubhouse, Fitness & Culture',
    items: ['Club house', 'Swimming pool', 'Gymnasium', 'Indoor games zone', 'Mini theatre', 'Multipurpose hall'],
  },
  {
    name: 'Open Grounds, Sacred & Security',
    items: ['Landscaped gardens', 'Children’s play area', 'Temple', 'Gated community', '24x7 security and CCTV'],
  },
] as const;

const LENSES: { key: Lens; label: string; sub: string }[] = [
  { key: 'scale', label: '01 · Township Scale', sub: '40 acres · 6 acres open · 3 km roads' },
  { key: 'amenities', label: '02 · 15 Gated Amenities', sub: 'Sports, clubhouse & landscaped grounds' },
  { key: 'reach', label: '03 · Corridor Reach', sub: 'DPS School 0 km to MIHAN 18 km' },
];

export default function EmpireShowcase() {
  const [lens, setLens] = useState<Lens>('scale');
  const [activeAmenity, setActiveAmenity] = useState<string>(amenities[0]);

  return (
    <div className="border border-ivory/15 bg-navy-deep/55">
      {/* Top Interactive Architectural Lens Bar */}
      <div className="grid border-b border-ivory/15 md:grid-cols-3">
        {LENSES.map((item, idx) => {
          const on = lens === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setLens(item.key)}
              aria-pressed={on}
              className={`group relative flex flex-col items-start px-6 py-5 text-left transition-colors duration-300 ${
                idx > 0 ? 'border-t border-ivory/15 md:border-l md:border-t-0' : ''
              } ${on ? 'bg-ivory/10' : 'hover:bg-ivory/[0.04]'}`}
            >
              <span className={`text-[0.75rem] font-semibold uppercase tracking-[0.16em] ${on ? 'text-gold' : 'text-ivory/65 group-hover:text-ivory/90'}`}>
                {item.label}
              </span>
              <span className="mt-1 font-display text-[1.125rem] text-ivory">{item.sub}</span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold transition-transform duration-500 ease-calm ${
                  on ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Interactive Split: Architectural SVG Blueprint Plate + Curated Dossier */}
      <div className="grid lg:grid-cols-12">
        {/* Left: Precision Architectural Diagram */}
        <div className="relative flex flex-col justify-between border-b border-ivory/15 p-5 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.75rem] uppercase tracking-[0.14em] text-ivory/60">
            <span>Conceptual Architectural Diagram · Dabha</span>
            <span className="tabular text-gold">40 Acres · Kh. 73/1, 73/3+</span>
          </div>

          <div className="my-6 aspect-[16/10] w-full overflow-hidden border border-ivory/10 bg-[#071320] p-3 sm:p-5">
            <svg
              viewBox="0 0 800 480"
              className="h-full w-full"
              role="img"
              aria-label="Conceptual architectural diagram illustrating Shree Ram Empire's 40-acre footprint, 6 acres of open space and amenities, 3 km internal road spine, and radial distances across Nagpur."
            >
              <defs>
                <pattern id="empire-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(248,246,241,0.06)" strokeWidth="1" />
                </pattern>
                <radialGradient id="empire-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(194,163,107,0.28)" />
                  <stop offset="100%" stopColor="rgba(194,163,107,0)" />
                </radialGradient>
              </defs>

              {/* Architectural Survey Grid */}
              <rect width="800" height="480" fill="url(#empire-grid)" />

              {/* Outer 40-Acre Boundary Envelope */}
              <rect
                x="36"
                y="46"
                width="728"
                height="388"
                fill="rgba(14,34,54,0.65)"
                stroke={lens === 'scale' ? '#C2A36B' : 'rgba(248,246,241,0.3)'}
                strokeWidth={lens === 'scale' ? 2 : 1.25}
              />

              {/* Corner Survey Crosshairs */}
              {[
                [36, 46],
                [764, 46],
                [36, 434],
                [764, 434],
              ].map(([cx, cy], i) => (
                <g key={i} stroke="#C2A36B" strokeWidth="1.5">
                  <line x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} />
                  <line x1={cx} y1={cy - 8} x2={cx} y2={cy + 8} />
                </g>
              ))}

              {/* Plotted Sector Subdivisions */}
              <g stroke="rgba(248,246,241,0.14)" strokeWidth="1" fill="rgba(248,246,241,0.02)">
                <rect x="60" y="68" width="204" height="140" />
                <rect x="60" y="272" width="204" height="140" />
                <rect x="536" y="68" width="204" height="140" />
                <rect x="536" y="272" width="204" height="140" />
                {[0, 1, 2, 3].map((k) => (
                  <g key={k}>
                    <line x1={100 + k * 40} y1="68" x2={100 + k * 40} y2="208" />
                    <line x1={100 + k * 40} y1="272" x2={100 + k * 40} y2="412" />
                    <line x1={576 + k * 40} y1="68" x2={576 + k * 40} y2="208" />
                    <line x1={576 + k * 40} y1="272" x2={576 + k * 40} y2="412" />
                  </g>
                ))}
              </g>

              {/* 3 km Wide Internal Road Spine */}
              <g>
                <line x1="36" y1="240" x2="764" y2="240" stroke="rgba(248,246,241,0.2)" strokeWidth="28" />
                <line
                  x1="36"
                  y1="240"
                  x2="764"
                  y2="240"
                  stroke={lens === 'scale' ? '#C2A36B' : 'rgba(248,246,241,0.45)'}
                  strokeWidth="1.5"
                  strokeDasharray="10 8"
                />
                <line x1="400" y1="46" x2="400" y2="434" stroke="rgba(248,246,241,0.16)" strokeWidth="20" />
                <rect x="74" y="228" width="176" height="24" rx="2" fill="#071320" fillOpacity="0.9" />
                <text x="162" y="244" textAnchor="middle" fill="#F8F6F1" fontSize="11.5" fontWeight="600" letterSpacing="1.6">
                  3 KM INTERNAL ROADS
                </text>
              </g>

              {/* 6-Acre Open Green & Amenity Precinct (15% proportional footprint) */}
              <g>
                <circle
                  cx="400"
                  cy="240"
                  r={lens === 'amenities' ? 156 : 124}
                  fill="url(#empire-glow)"
                  className="transition-all duration-500"
                />
                <rect
                  x="296"
                  y="144"
                  width="208"
                  height="192"
                  rx="2"
                  fill={lens === 'amenities' ? 'rgba(194,163,107,0.24)' : 'rgba(194,163,107,0.14)'}
                  stroke="#C2A36B"
                  strokeWidth={lens === 'amenities' ? 2.2 : 1.5}
                />
                <rect x="312" y="160" width="76" height="62" fill="none" stroke="rgba(248,246,241,0.35)" strokeWidth="1" />
                <circle cx="446" cy="191" r="24" fill="none" stroke="rgba(248,246,241,0.35)" strokeWidth="1" />
                <rect x="312" y="260" width="176" height="60" fill="none" stroke="rgba(248,246,241,0.35)" strokeWidth="1" />

                <text x="400" y="236" textAnchor="middle" fill="#F8F6F1" fontSize="17" fontFamily="serif">
                  6 Acres Open &amp; Amenities
                </text>
                <text x="400" y="255" textAnchor="middle" fill="#C2A36B" fontSize="11.5" fontWeight="600" letterSpacing="1.8">
                  {lens === 'amenities' ? activeAmenity.toUpperCase() : '15% DEDICATED GREEN CORE'}
                </text>
              </g>

              {/* Radial Distance Overlay when Corridor Reach lens is active */}
              {lens === 'reach' && (
                <g>
                  {[
                    { r: 102, label: '2 km · Outer Ring Rd' },
                    { r: 162, label: '5–9 km · Metro & Mankapur' },
                    { r: 222, label: '14–18 km · Airport & MIHAN' },
                  ].map((ring) => (
                    <g key={ring.label}>
                      <circle cx="400" cy="240" r={ring.r} fill="none" stroke="#C2A36B" strokeOpacity="0.5" strokeDasharray="4 4" />
                      <text x="400" y={240 - ring.r - 6} textAnchor="middle" fill="#C2A36B" fontSize="11.5" fontWeight="600" letterSpacing="1.4">
                        {ring.label.toUpperCase()}
                      </text>
                    </g>
                  ))}
                </g>
              )}

              {/* DPS School Adjacency Marker (0 km) */}
              <g transform="translate(46, 28)">
                <circle cx="0" cy="0" r="4.5" fill="#C2A36B" />
                <text x="12" y="4.5" fill="#F8F6F1" fontSize="12.5" fontWeight="600" letterSpacing="1.5">
                  BESIDE DPS SCHOOL · 0 KM
                </text>
              </g>

              {/* Compass & Scale Legend */}
              <g transform="translate(764, 462)" fill="rgba(248,246,241,0.72)" fontSize="11.5" letterSpacing="1.6">
                <text x="0" y="0" textAnchor="end">DABHA · 40 ACRES TOTAL</text>
              </g>
            </svg>
          </div>

          <p className="text-[0.8125rem] text-ivory/65">
            Conceptual proportion diagram illustrating scale and amenity zoning — not the sanctioned layout plan.
          </p>
        </div>

        {/* Right: Dynamic Architectural Specification Panel */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          {lens === 'scale' && (
            <div>
              <p className="eyebrow">Spatial Proportion</p>
              <h3 className="mt-3 font-display text-h3 text-ivory">Designed for breathing room.</h3>
              <p className="mt-3 text-small leading-relaxed text-ivory/75">
                Instead of packing plots edge-to-edge, Shree Ram Empire allocates 6 full acres exclusively to gardens, sports courts, temple, and clubhouse facilities.
              </p>

              <dl className="mt-7 divide-y divide-ivory/15 border-y border-ivory/15">
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-small text-ivory/75">Total Township Area</dt>
                  <dd className="tabular font-display text-[1.5rem] text-ivory">40 Acres</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-small text-ivory/75">Open Green &amp; Amenity Core</dt>
                  <dd className="tabular font-display text-[1.5rem] text-gold">6 Acres</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-small text-ivory/75">Wide Internal Roads</dt>
                  <dd className="tabular font-display text-[1.5rem] text-ivory">3 km</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-small text-ivory/75">Security &amp; Perimeter</dt>
                  <dd className="text-right font-semibold text-ivory">24×7 Gated &amp; CCTV</dd>
                </div>
              </dl>
            </div>
          )}

          {lens === 'amenities' && (
            <div>
              <p className="eyebrow">15 Planned Amenities</p>
              <h3 className="mt-3 font-display text-h3 text-ivory">Life inside the gate.</h3>
              <p className="mt-2 text-small text-ivory/70">Select any amenity to highlight it on the township precinct.</p>

              <div className="mt-5 space-y-5">
                {AMENITY_GROUPS.map((grp) => (
                  <div key={grp.name}>
                    <p className="mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold">
                      {grp.name}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {grp.items.map((item) => {
                        const on = activeAmenity === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setActiveAmenity(item)}
                            className={`rounded-sm border px-2.5 py-1 text-[0.8125rem] transition-colors ${
                              on
                                ? 'border-gold bg-gold text-navy-deep font-semibold'
                                : 'border-ivory/20 bg-ivory/[0.04] text-ivory/85 hover:border-ivory/50'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {lens === 'reach' && (
            <div>
              <p className="eyebrow">Nagpur Connectivity</p>
              <h3 className="mt-3 font-display text-h3 text-ivory">Adjacent to DPS School, connected across Nagpur.</h3>
              <ol className="mt-6 divide-y divide-ivory/15 border-y border-ivory/15">
                {distances.map((d) => (
                  <li key={d.place} className="flex items-center justify-between gap-4 py-3 text-small">
                    <span className="text-ivory/85">{d.place}</span>
                    <span className="tabular font-semibold text-gold">{d.km} km</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-6 border-t border-ivory/15 pt-4 text-[0.8125rem] text-ivory/65">
            Developed by Concrete Developers and Rachna Construction Co.
          </div>
        </div>
      </div>
    </div>
  );
}

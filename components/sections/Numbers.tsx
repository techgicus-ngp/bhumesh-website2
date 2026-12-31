import CountUp from '@/components/motion/CountUp';
import { areas } from '@/data/places';
import { site } from '@/data/site';

const stats = [
  { value: site.plotsSold, label: 'plots sold' },
  { value: String(site.since), label: 'the year we started in Nagpur', from: 1990 },
  { value: site.loanUpTo, label: 'bank loan assistance', before: 'Up to' },
  { value: String(areas.length), label: 'areas around the city with our projects' },
];

export default function Numbers() {
  return (
    <section id="numbers" aria-label="Bhumesh Realtors in numbers" className="wrap pt-[clamp(44px,4.6vw,76px)]">
      <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end border-l border-navy/20 pl-5 pr-3 md:pl-7">
            <dt className="mt-2 max-w-[20ch] leading-snug">{s.label}</dt>
            <dd className="font-display text-[clamp(2.75rem,6vw,5.75rem)] leading-none tracking-[-0.02em] text-navy">{s.before && <span className="mr-2 font-sans text-small tracking-normal">{s.before}</span>}<CountUp value={s.value} from={s.from} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

import BookLink from '@/components/ui/BookLink';
import { buySteps } from '@/data/copy';

/** Five clear acquisition steps from enquiry to registration. */
export default function HowToBuy() {
  return (
    <section id="how-to-buy" aria-labelledby="buy-title" className="wrap py-section">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div>
          <p className="eyebrow">Acquisition Process</p>
          <h2 id="buy-title" className="mt-3" data-reveal="heading">Five steps to your own plot.</h2>
        </div>
        <BookLink place="how to buy" className="btn btn-line">Start with a free visit</BookLink>
      </div>
      <ol className="relative mt-12 grid gap-y-9 lg:mt-16 lg:grid-cols-5 lg:gap-x-8" data-draw>
        <li aria-hidden="true" className="absolute bottom-6 left-[5px] top-3 w-px bg-navy/20 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[5px] lg:h-px lg:w-auto">
          <span className="block h-full w-full origin-top bg-terracotta [transform:scaleY(var(--draw,1))] lg:origin-left lg:[transform:scaleX(var(--draw,1))]" />
        </li>
        {buySteps.map((s, i) => (
          <li key={s.name} className="relative pl-10 lg:pl-0 lg:pt-10">
            <span aria-hidden="true" className="absolute left-0 top-[7px] h-[11px] w-[11px] rounded-full border-2 border-terracotta-deep bg-ivory lg:top-0">
              <span className="absolute -inset-px rounded-full bg-terracotta-deep" style={{ opacity: `clamp(0, calc((var(--draw, 1) - ${i / 5}) * 16), 1)` }} />
            </span>
            <span className="tabular font-display text-[2.5rem] leading-none text-terracotta-deep lg:text-[clamp(2.75rem,4vw,4.25rem)]">
              0{i + 1}
            </span>
            <h3 className="mt-3">{s.name}</h3>
            <p className="mt-2 max-w-[32ch] text-small text-charcoal/80">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

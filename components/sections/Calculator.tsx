import EmiCalculator from '@/components/ui/EmiCalculator';

export default function Calculator() {
  return (
    <section id="calculator" aria-labelledby="calc-title" className="bg-beige">
      <div className="wrap py-section">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 lg:mb-12">
          <div>
            <p className="eyebrow">Financial Planning</p>
            <h2 id="calc-title" className="mt-3" data-reveal="heading">Plan your plot cost.</h2>
          </div>
          <p className="max-w-[27rem] text-charcoal/80">
            Select a project and plot size, then enter the interest rate quoted by your bank to estimate monthly EMI.
          </p>
        </div>
        <EmiCalculator id="home-emi" />
      </div>
    </section>
  );
}

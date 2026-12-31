import ProjectBrowser from '@/components/projects/ProjectBrowser';

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="wrap py-section">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-navy/15 pb-8">
        <div>
          <p className="eyebrow">Verified Portfolio</p>
          <h2 id="projects-title" className="mt-3 max-w-[14em]" data-reveal="heading">
            Choose your location. See the rate.
          </h2>
        </div>
        <p className="max-w-[26rem] text-charcoal/80">
          Transparent rate per sq ft and verified approval details on every plotted development. No hidden charges.
        </p>
      </div>
      <ProjectBrowser id="home" />
    </section>
  );
}

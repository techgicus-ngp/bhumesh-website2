import ProjectBrowser from '@/components/projects/ProjectBrowser';
import Invite from './Invite';
import Page from './Page';

export default function ProjectsPage() {
  return (
    <Page
      title="Plots in Nagpur"
      here="Projects"
      lead="Residential plots near Wardha Road, MIHAN, Samruddhi Mahamarg and IIIT Nagpur. Confirmed rate per sq ft and approval details on every project."
    >
      <section aria-label="All projects" className="wrap pb-section [&>div:first-of-type]:mt-0">
        <h2 className="sr-only">All projects</h2>
        <ProjectBrowser id="all" />
      </section>
      <Invite place="projects" />
    </Page>
  );
}

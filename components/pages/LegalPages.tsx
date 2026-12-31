import { site } from '@/data/site';
import Page from './Page';

export function PrivacyPage() {
  return (
    <Page title="Privacy policy" here="Privacy policy">
      <div className="wrap prose-plain pb-section">
        <p>This page explains what Bhumesh Realtors does with the details you share on this website.</p>
        <h2>What we collect</h2>
        <ul><li>Your name and phone number, when you book a site visit.</li><li>The project, the preferred date and the message, if you add them.</li><li>Basic visit statistics, such as which buttons are used.</li></ul>
        <h2>How we use it</h2>
        <p>We use your details to call you, confirm your visit and answer your questions. We ask for your consent in the form before you send it.</p>
        <h2>Who sees it</h2>
        <p>Our team, and the service providers that deliver the form to us. We do not sell your details. If you choose to message us on WhatsApp, the WhatsApp terms also apply. If you open a Google map on a page, your browser connects to Google.</p>
        <h2>Your choices</h2>
        <p>You can ask us to show, correct or delete your details, or to stop calling you. Write to <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phones[0].label}.</p>
      </div>
    </Page>
  );
}
export function TermsPage() {
  return (
    <Page title="Terms" here="Terms">
      <div className="wrap prose-plain pb-section">
        <h2>Information on this website</h2>
        <p>Rates, availability, amenities and distances are for general information and can change. Please confirm every detail with our office, and read the project documents, before you book or pay.</p>
        <h2>RERA</h2>
        <p>Where a project has a MahaRERA number, it is shown on the project page. You can check it at <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noopener">maharera.maharashtra.gov.in</a>.</p>
        <h2>Pictures</h2>
        <p>Site photos are real. 3D scenes, drawings and views marked “Illustration” or “Artist’s impression” are not photos of a project. On our own map the pins stand at the area, not at the exact site, and roads are simplified.</p>
        <h2>Cost and EMI calculator</h2>
        <p>The results are for planning only. The bank decides the final loan amount and interest rate. Registration, stamp duty and taxes are extra.</p>
        <h2>Investment</h2>
        <p>Nothing on this website is a promise of returns or of a rise in value.</p>
      </div>
    </Page>
  );
}

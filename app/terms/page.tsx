import { TermsPage } from '@/components/pages/LegalPages';
import { meta } from '@/lib/meta';
export const metadata = meta({ title: 'Terms', description: 'How to read the rates, RERA numbers, pictures and calculator results on the Bhumesh Realtors website.', path: '/terms' });
export default function Route() { return <TermsPage />; }

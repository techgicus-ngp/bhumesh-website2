import { PrivacyPage } from '@/components/pages/LegalPages';
import { meta } from '@/lib/meta';
export const metadata = meta({ title: 'Privacy policy', description: 'What Bhumesh Realtors collects when you book a site visit, how we use it, and how to have it corrected or deleted.', path: '/privacy' });
export default function Route() { return <PrivacyPage />; }

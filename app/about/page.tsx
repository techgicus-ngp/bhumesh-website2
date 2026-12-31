import AboutPage from '@/components/pages/AboutPage';
import { meta } from '@/lib/meta';
export const metadata = meta({ title: 'About us', description: 'Bhumesh Realtors has helped families buy plots in Nagpur since 2018. Read what we stand for, our mission and our vision.', path: '/about' });
export default function Route() { return <AboutPage />; }

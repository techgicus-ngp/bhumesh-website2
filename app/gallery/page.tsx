import GalleryPage from '@/components/pages/GalleryPage';
import { meta } from '@/lib/meta';
export const metadata = meta({ title: 'Gallery', description: 'Photos of Bhumesh Realtors: award evenings, our own events and the minutes backstage.', path: '/gallery' });
export default function Route() { return <GalleryPage />; }

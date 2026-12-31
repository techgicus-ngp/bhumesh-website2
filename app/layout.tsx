import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import QuickBar from '@/components/layout/QuickBar';
import Cursor from '@/components/motion/Cursor';
import MotionProvider from '@/components/motion/MotionProvider';
import MotionRoot from '@/components/motion/MotionRoot';
import SmoothScroll from '@/components/motion/SmoothScroll';
import { site } from '@/data/site';
import './globals.css';
import './motion.css';

const gilda = localFont({ src: './fonts/gilda-display.woff2', variable: '--font-gilda', weight: '400', display: 'swap', adjustFontFallback: 'Times New Roman' });
const manrope = localFont({ src: './fonts/manrope.woff2', variable: '--font-manrope', weight: '200 800', display: 'swap', adjustFontFallback: 'Arial' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#F8F6F1' };

const schema = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: site.name,
  slogan: site.tagline,
  url: site.url,
  image: `${site.url}/brand/share.jpg`,
  logo: `${site.url}/brand/logo.webp`,
  foundingDate: String(site.since),
  telephone: '+91 95239 52308',
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postcode, addressCountry: 'IN' },
  areaServed: ['Shankarpur', 'Gotal Panjari', 'Dongargaon', 'Waranga', 'Isasani', 'Dabha', 'Sonurli'].map((n) => `${n}, Nagpur`),
  sameAs: site.social.map((s) => s.href),
};

/**
 * Entrance motion starts hidden only when scripts run and the visitor has not asked for less motion.
 * If the page scripts do not arrive within 5 seconds, everything is shown.
 */
const motionSwitch = "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var c=document.documentElement.classList;c.add('motion');setTimeout(function(){window.__motion||c.remove('motion')},5000)}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${gilda.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: motionSwitch }} /></head>
      <body>
        <a href="#main" className="btn btn-main fixed left-4 top-[-90px] z-[80] focus:top-4">Skip to the content</a>
        <MotionProvider>
          <SmoothScroll />
          <Header />
          {children}
          <Footer />
          <QuickBar />
        </MotionProvider>
        <MotionRoot />
        <Cursor />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}

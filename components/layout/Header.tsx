'use client';
import { AnimatePresence, m } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { pauseScroll, scrollTo } from '@/components/motion/SmoothScroll';
import BookLink from '@/components/ui/BookLink';
import ContactLink from '@/components/ui/ContactLink';
import { headerLinks, moreLinks, officeLine, site } from '@/data/site';
import { asset } from '@/lib/asset';
import { PhoneIcon } from './Icons';

const WIDE = '(min-width: 1100px)';

export default function Header() {
  const path = usePathname(), home = path === '/';
  const [down, setDown] = useState(false), [menu, setMenu] = useState(false), [atMap, setAtMap] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setDown(window.scrollY > 36);
      const r = document.getElementById('locations')?.getBoundingClientRect();
      setAtMap(!!r && r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.4);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  useEffect(() => {
    if (!menu) return;
    pauseScroll(true);
    panel.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
      if (e.key !== 'Tab') return;
      const items = [toggle.current!, ...Array.from(panel.current!.querySelectorAll<HTMLElement>('a'))];
      const i = items.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length].focus();
    };
    const wide = window.matchMedia(WIDE), close = () => setMenu(false), back = toggle.current;
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      pauseScroll(false);
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
      back?.focus({ preventScroll: true });
    };
  }, [menu]);

  /** Links to a place on the page that is already open travel there. Everything else is a normal link. */
  const go = (href: string) => (e: React.MouseEvent) => {
    setMenu(false);
    if (e.detail > 0) (e.currentTarget as HTMLElement).blur();
    const id = href.startsWith('/#') ? href.slice(2) : home && href === '/' ? 'top' : '';
    if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    requestAnimationFrame(() => (id === 'top' ? scrollTo(0) : scrollTo(`#${id}`)));
  };
  const current = (href: string) => (href === '/#locations' ? home && atMap : path === href || path.startsWith(`${href}/`));
  const solid = down || !home || menu;

  return (
    <>
      <header
        data-solid={solid || undefined}
        className="group/bar fixed inset-x-0 top-0 z-50 border-b border-ivory/15 bg-gradient-to-b from-navy-deep/75 via-navy-deep/40 to-transparent transition-[background-color,border-color,backdrop-filter] duration-300 data-[solid]:border-navy/10 data-[solid]:bg-ivory/95 data-[solid]:from-transparent data-[solid]:via-transparent data-[solid]:backdrop-blur-md"
      >
        <div className="wrap flex h-[var(--bar)] items-center justify-between gap-6">
          <Link
            href="/"
            onClick={go('/')}
            aria-label="Bhumesh Realtors, home"
            className="shrink-0 bg-transparent p-0"
          >
            <img src={asset('/brand/logo.webp')} width={804} height={266} alt="Bhumesh Realtors, A Tradition of Trust" className="h-[44px] w-auto transition-[filter] duration-300 min-[1100px]:h-[54px] brightness-0 invert drop-shadow-[0_1px_6px_rgba(8,22,36,0.55)] group-data-[solid]/bar:brightness-100 group-data-[solid]/bar:invert-0 group-data-[solid]/bar:drop-shadow-none" />
          </Link>

          <nav aria-label="Main" className="hidden min-[1100px]:block">
            <ul className="flex items-center gap-[clamp(18px,2.1vw,38px)] text-[0.9375rem] font-medium tracking-[0.01em] text-ivory transition-colors duration-300 group-data-[solid]/bar:text-navy">
              {headerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={go(l.href)} aria-current={current(l.href) ? 'page' : undefined} className="group relative flex h-11 items-center opacity-90 transition-opacity hover:opacity-100">
                    {l.label}
                    <span className="absolute inset-x-0 bottom-1.5 h-[1.5px] origin-left scale-x-0 bg-gold transition-transform duration-300 ease-calm group-hover:scale-x-100 group-aria-[current=page]:scale-x-100 group-data-[solid]/bar:bg-terracotta" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-6 min-[1100px]:flex">
            <ContactLink
              href={site.phones[0].href}
              event="call"
              place="nav"
              className="hidden items-center gap-2 whitespace-nowrap text-[0.9375rem] font-semibold text-ivory/95 transition-colors hover:text-gold group-data-[solid]/bar:text-navy group-data-[solid]/bar:hover:text-terracotta-deep min-[1360px]:flex"
            >
              <PhoneIcon />{site.phones[0].label}
            </ContactLink>
            <BookLink
              place="nav"
              className="btn !min-h-[44px] whitespace-nowrap !px-5 bg-ivory text-navy hover:bg-sandstone group-data-[solid]/bar:bg-terracotta-deep group-data-[solid]/bar:text-white group-data-[solid]/bar:hover:bg-navy"
            >
              Book a site visit
            </BookLink>
          </div>

          <button
            ref={toggle}
            type="button"
            className="-mr-2.5 grid h-12 w-12 place-items-center text-ivory transition-colors group-data-[solid]/bar:text-navy min-[1100px]:hidden"
            aria-expanded={menu}
            aria-controls="phone-menu"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            onClick={() => setMenu((x) => !x)}
          >
            <span className="relative block h-4 w-7">
              <span className={`absolute left-0 top-[3px] h-[1.5px] w-full bg-current transition-transform duration-300 ease-calm ${menu ? 'translate-y-[4.5px] rotate-45' : ''}`} />
              <span className={`absolute bottom-[3px] left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ease-calm ${menu ? '-translate-y-[4.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <m.div
            ref={panel}
            id="phone-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ivory px-gutter pb-28 pt-[calc(var(--bar)+16px)] min-[1100px]:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.2, 1] }}
          >
            <ul>
              {headerLinks.map((l, i) => (
                <m.li key={l.href} className="border-b border-navy/15" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 + i * 0.04, duration: 0.4, ease: 'easeOut' }}>
                  <Link href={l.href} onClick={go(l.href)} aria-current={current(l.href) ? 'page' : undefined} className="flex min-h-[60px] items-center font-display text-[1.75rem] text-navy aria-[current=page]:text-terracotta-deep">{l.label}</Link>
                </m.li>
              ))}
            </ul>
            <ul className="mt-6 grid grid-cols-2 gap-x-6">
              {moreLinks.map((l) => <li key={l.href}><Link href={l.href} onClick={go(l.href)} className="flex min-h-[44px] items-center text-navy">{l.label}</Link></li>)}
            </ul>
            <div className="mt-auto pt-8">
              {site.phones.map((p) => <ContactLink key={p.href} href={p.href} event="call" place="menu" className="flex min-h-[44px] items-center text-lg font-semibold text-navy">{p.label}</ContactLink>)}
              <p className="mt-1 max-w-[32ch] text-small">{officeLine}</p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

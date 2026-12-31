'use client';
import { AnimatePresence, m } from 'framer-motion';
import { forwardRef } from 'react';
import { coverOf } from '@/data/projects';
import { PhotoCard, RegisterRow } from './ProjectCard';
import ProjectFilters, { NoMatch, useProjectFilter } from './ProjectFilters';

/** Filtered projects move to their new place and the others leave. */
const Item = forwardRef<HTMLLIElement, { children: React.ReactNode; className?: string }>(function Item({ children, className }, ref) {
  return (
    <m.li
      ref={ref}
      layout="position"
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.4 } }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ layout: { duration: 0.5, ease: [0.45, 0, 0.2, 1] } }}
    >
      {children}
    </m.li>
  );
});

/**
 * All projects with filters.
 * Photographed sites are framed as large editorial plates.
 * Developments awaiting site photography appear below as architectural location & specification dossiers.
 */
export default function ProjectBrowser({ id }: { id: string }) {
  const { filter, setFilter, list } = useProjectFilter();
  const shown = list.filter(coverOf), rest = list.filter((p) => !coverOf(p));
  return (
    <>
      <div className="mt-8">
        <ProjectFilters id={id} filter={filter} setFilter={setFilter} count={list.length} />
      </div>

      {/* Photographed Developments */}
      <ul className="mt-10 grid gap-x-[3.5vw] gap-y-14 empty:hidden lg:mt-12 lg:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <Item
              key={p.slug}
              className={shown.length === 1 ? 'lg:col-span-8' : i % 2 === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
            >
              <PhotoCard project={p} />
            </Item>
          ))}
        </AnimatePresence>
      </ul>

      {/* Projects with Editorial Location Dossiers (awaiting site photography) */}
      {rest.length > 0 && (
        <div className={shown.length ? 'mt-16 border-t border-navy/15 pt-10' : 'mt-8'}>
          {shown.length > 0 && (
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <p className="eyebrow">Additional Developments & Location Dossiers</p>
              <p className="text-small text-charcoal/75">
                True-scale Nagpur location pins and verified pricing · Site photography pending
              </p>
            </div>
          )}
          <ul className="grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {rest.map((p) => (
                <Item key={p.slug}>
                  <RegisterRow project={p} />
                </Item>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      )}

      {!list.length && <NoMatch onClear={() => setFilter({ area: 'all', price: 'any', rera: false })} />}
    </>
  );
}

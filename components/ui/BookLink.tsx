'use client';
import Link from 'next/link';
import { scrollTo } from '@/components/motion/SmoothScroll';
import { track } from '@/lib/track';

/** Goes to the visit form on this page, or to the contact page. The project is filled in on the way. */
export default function BookLink({ children, project, place, className = 'btn btn-main' }: { children: React.ReactNode; project?: string; place: string; className?: string }) {
  return (
    <Link
      href={project ? `/contact?project=${project}` : '/contact'}
      className={className}
      onClick={(e) => {
        track('visit', place);
        if (!document.getElementById('visit')) return;
        e.preventDefault();
        if (project) window.dispatchEvent(new CustomEvent('visit-project', { detail: project }));
        scrollTo('#visit');
      }}
    >
      {children}
    </Link>
  );
}

import BookLink from '@/components/ui/BookLink';
import ContactLink from '@/components/ui/ContactLink';
import { askLink, site } from '@/data/site';
import { ChatIcon, FlagIcon, PhoneIcon } from './Icons';

/** Phones: call, chat and book are always one thumb away. */
export default function QuickBar() {
  const cell = 'flex h-[58px] items-center justify-center gap-1.5 sm:gap-2';
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1fr_1.15fr_1.35fr] border-t border-navy/15 bg-ivory pb-[env(safe-area-inset-bottom)] text-[clamp(0.8125rem,3.9vw,0.9375rem)] font-semibold text-navy md:hidden">
      <ContactLink href={site.phones[0].href} event="call" place="bar" className={cell}><PhoneIcon />Call</ContactLink>
      <ContactLink href={askLink} event="whatsapp" place="bar" className={`${cell} border-l border-navy/15`}><ChatIcon />WhatsApp</ContactLink>
      <BookLink place="bar" className={`${cell} bg-terracotta-deep text-white`}><FlagIcon />Book visit</BookLink>
    </nav>
  );
}

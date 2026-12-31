type Event = 'call' | 'whatsapp' | 'visit' | 'map' | 'form';
declare global {
  interface Window { dataLayer?: unknown[] }
}
/** Sends an event to Google Tag Manager or GA4, whichever reads window.dataLayer. */
export function track(event: Event, place: string) {
  if (typeof window === 'undefined') return;
  (window.dataLayer ||= []).push({ event: `br_${event}`, place });
}

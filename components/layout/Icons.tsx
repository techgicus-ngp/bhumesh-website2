const base = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
export const PhoneIcon = () => (
  <svg {...base}><path d="M5 3.5h3.6l1.7 4.6-2.2 1.6a12.4 12.4 0 0 0 6.2 6.2l1.6-2.2 4.6 1.7V19a1.9 1.9 0 0 1-2 1.9A16.4 16.4 0 0 1 3.1 5.5 1.9 1.9 0 0 1 5 3.5Z" /></svg>
);
export const ChatIcon = () => (
  <svg {...base}><path d="M3.6 20.4 5 16.2a8.6 8.6 0 1 1 3.2 3Z" /><path d="M8.7 10.3h6.6M8.7 13.6h4.4" /></svg>
);
export const FlagIcon = () => (
  <svg {...base}><path d="M6 21V3.6M6 4.4h11.2l-2.4 3.8 2.4 3.8H6M3.5 21h5" /></svg>
);

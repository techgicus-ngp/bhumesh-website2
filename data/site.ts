/** Contact details and links. Edit them here only. */
const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919523952308';

export const site = {
  name: 'Bhumesh Realtors',
  tagline: 'A Tradition of Trust',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://bhumeshrealtors.com',
  title: 'Plots in Nagpur | Bhumesh Realtors, A Tradition of Trust',
  description:
    'Residential plots across Nagpur since 2018, with up to 90% bank loan assistance. Shankarpur, Waranga, Dongargaon, Isasani and Dabha. Book a free site visit.',
  address: {
    street: '1st Floor, Above Kia Showroom, Somalwada, Wardha Road',
    city: 'Nagpur',
    region: 'Maharashtra',
    postcode: '440025',
  },
  phones: [
    { label: '+91 95239 52308', href: 'tel:+919523952308' },
    { label: '0712 2222712', href: 'tel:+917122222712' },
  ],
  email: 'contact@bhumeshrealtors.com',
  founder: 'Mr. Bhumesh',
  since: 2018,
  plotsSold: '3,000+',
  loanUpTo: '90%',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/bhumesh_realtors_official_page/' },
    { label: 'Facebook', href: 'https://www.facebook.com/bhumeshrealtors/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@bhumeshrealtors5206' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/bhumesh-realtors/' },
    { label: 'X', href: 'https://x.com/BhumeshRealtors' },
  ],
} as const;

export const whatsappLink = (message: string) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

/** Opens a chat. Every WhatsApp button uses this message unless a project page gives its own. */
export const askLink = whatsappLink('Hello Bhumesh Realtors, I would like to know more about your plots.');

export const officeLine = `${site.address.street}, ${site.address.city} ${site.address.postcode}`;
export const officeMap = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Bhumesh Realtors, ${officeLine}`)}`;

/** The bar at the top. */
export const headerLinks = [
  { label: 'Projects', href: '/projects' },
  { label: 'Locations', href: '/#locations' },
  { label: 'About', href: '/about' },
  { label: 'Founder', href: '/founder' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Extra links in the phone menu and the footer. */
export const moreLinks = [
  { label: 'Shree Ram Empire', href: '/#shree-ram-empire' },
  { label: 'How to buy', href: '/#how-to-buy' },
  { label: 'EMI calculator', href: '/#calculator' },
  { label: 'FAQ', href: '/#faq' },
] as const;

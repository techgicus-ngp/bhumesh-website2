/**
 * Every project in one place. Change a rate here and it changes across the site.
 *
 * rate: rupees per sq ft, or null for "Price on request".
 * rera: the MahaRERA number, or null. When null the site says "Ask us for approval details".
 * published: false keeps a project off the site until the client confirms it.
 */
export type ProjectImage = { src: string; alt: string; kind: 'photo' | 'plan' | 'view' };

export type Project = {
  slug: string;
  name: string;
  area: string;
  landmark?: string;
  rate: number | null;
  rera: string | null;
  khasra: string | null;
  map: string | null;
  published: boolean;
  summary: string;
  features: string[];
  distances?: { place: string; value: string }[];
  images: ProjectImage[];
  /** MahaRERA QR code image in /public. The project page shows it when it is set. */
  qr?: string;
  credit?: string;
};

/** Real site photos, numbered site-1.webp, site-2.webp and so on. */
const photos = (slug: string, count: number, name: string): ProjectImage[] =>
  Array.from({ length: count }, (_, i) => ({
    src: `/projects/${slug}/site-${i + 1}.webp`,
    alt: `${name} site photo ${i + 1}`,
    kind: 'photo' as const,
  }));

export const projects: Project[] = [
  {
    slug: 'sumukh-enclave-shankarpur',
    name: 'Sumukh Enclave',
    area: 'Shankarpur',
    rate: 3800,
    rera: 'P50500080523',
    khasra: '47',
    map: 'https://shorturl.at/NRv3T',
    published: true,
    summary: 'Residential plots in Shankarpur, near Wardha Road.',
    features: [],
    images: [],
  },
  {
    slug: 'anandam-elite-5-shankarpur',
    name: 'Anandam Elite 5',
    area: 'Shankarpur',
    rate: 3450,
    rera: 'P50500080788',
    khasra: '36/2/B',
    map: 'https://shorturl.at/UJYou',
    published: true,
    summary: 'Residential plots in Shankarpur, near Wardha Road.',
    features: [],
    images: [],
  },
  {
    slug: 'anandam-elite-6-shankarpur',
    name: 'Anandam Elite 6',
    area: 'Shankarpur',
    rate: 3450,
    rera: 'PP1190002501757',
    khasra: '36/2/A',
    map: 'https://shorturl.at/UJYou',
    published: true,
    summary: 'Residential plots in Shankarpur, near Wardha Road.',
    features: [],
    images: [],
  },
  {
    slug: 'anandam-elite-gotal-panjari',
    name: 'Anandam Elite',
    area: 'Gotal Panjari',
    rate: 5500,
    rera: null,
    khasra: '5/2',
    map: 'https://shorturl.at/F8lkb',
    published: true,
    summary: 'Residential plots in Gotal Panjari, Nagpur.',
    features: [],
    images: [],
  },
  {
    slug: 'anandam-elite-9-10-dongargaon',
    name: 'Anandam Elite 9 and 10',
    area: 'Dongargaon',
    landmark: 'Near Wardha Road',
    rate: 2075,
    rera: null,
    khasra: '83, 84',
    map: 'https://shorturl.at/aIBYF',
    published: true,
    summary: 'Residential plots in Dongargaon, a few minutes from Wardha Road and close to Samruddhi Mahamarg and MIHAN.',
    features: [
      'Entrance gate',
      'Wide internal roads',
      'Underground sewage line',
      'Electricity connection for each plot',
      'Drainage system',
      'Demarcated plots',
      'Green zones and open areas',
    ],
    images: photos('anandam-elite-9-10-dongargaon', 3, 'Anandam Elite 9 and 10'),
  },
  {
    slug: 'narayana-space-2-waranga',
    name: 'Narayana Space II',
    area: 'Waranga',
    landmark: 'Near IIIT Nagpur',
    rate: 1375,
    rera: 'PP1190002600541',
    khasra: '105',
    map: 'https://shorturl.at/fDhWJ',
    published: true,
    summary: 'Residential plots in Waranga, near IIIT Nagpur.',
    features: [],
    images: [],
  },
  {
    slug: 'anandam-elite-isasani',
    name: 'Anandam Elite',
    area: 'Isasani',
    landmark: 'Near MIHAN',
    rate: 2100,
    rera: 'PP1190002501851',
    khasra: '87/1',
    map: 'https://shorturl.at/aZwAZ',
    published: true,
    summary: 'Residential plots in Isasani, near MIHAN and AIIMS Nagpur.',
    features: [
      'Internal cement roads',
      'Electricity and water provision',
      'Drainage and sewage systems',
      'Gated community with 24/7 security',
      'Landscaped garden and children’s play area',
    ],
    images: photos('anandam-elite-isasani', 4, 'Anandam Elite, Isasani'),
  },
  {
    slug: 'shree-ram-empire-dabha',
    name: 'Shree Ram Empire',
    area: 'Dabha',
    landmark: 'Beside DPS School',
    rate: 3575,
    rera: 'PP1190002502403',
    khasra: '73/1, 73/3 and more',
    map: 'https://shorturl.at/aNC9s',
    published: true,
    summary:
      'A 40-acre residential township at Dabha, Nagpur, beside DPS School. 6 acres are kept for open spaces and amenities, with 3 km of wide internal roads.',
    credit: 'Developed by Concrete Developers and Rachna Construction Co.',
    features: [
      'Landscaped gardens', 'Gymnasium', 'Badminton court', 'Indoor games zone', 'Mini theatre', 'Multipurpose hall', 'Temple',
      'Football ground', 'Basketball court', 'Cricket turf', 'Swimming pool', 'Club house', 'Children’s play area',
      '24x7 security and CCTV', 'Gated community',
    ],
    distances: [
      { place: 'DPS School', value: '0 km' },
      { place: 'Outer Ring Road', value: '2 km' },
      { place: 'Mankapur Square', value: '5 km' },
      { place: 'Hingna MIDC', value: '8 km' },
      { place: 'Sitabuldi / Zero Mile Metro', value: '9 km' },
      { place: 'Nagpur Railway Station', value: '10 km' },
      { place: 'Airport', value: '14 km' },
      { place: 'AIIMS / MIHAN', value: '18 km' },
    ],
    images: [],
  },
  {
    slug: 'anandam-elite-sonurli',
    name: 'Anandam Elite',
    area: 'Sonurli',
    rate: null,
    rera: null,
    khasra: '43',
    map: null,
    published: true,
    summary: 'Residential plots in Sonurli.',
    features: [],
    images: [],
  },

  // ---- Described in the PDF, hidden until the client confirms them ----
  {
    slug: 'nature-nest',
    name: 'Nature Nest',
    area: 'Besa',
    rate: 3350,
    rera: null,
    khasra: null,
    map: null,
    published: false,
    summary: 'Residential plots in Besa, close to schools, shopping, hospitals and metro stations.',
    features: ['Swimming pool', 'Badminton court', 'Gym', 'Garden area', 'Parking area', 'Sewage line and drainage'],
    images: [
      ['view-layout', 'layout'], ['view-entrance-gate', 'entrance gate'], ['view-basketball-court', 'basketball court'],
      ['view-road-front', 'road frontage'], ['view-amenity-area', 'amenity area'], ['view-garden', 'garden'],
    ].map(([f, what]) => ({ src: `/projects/nature-nest/${f}.webp`, alt: `Nature Nest ${what}, artist’s impression`, kind: 'view' as const })),
  },
  {
    slug: 'mohgaon',
    name: 'Mohgaon',
    area: 'Mohgaon',
    landmark: 'Near Wardha Road',
    rate: 1950,
    rera: null,
    khasra: '43, 44',
    map: null,
    published: false,
    summary: 'Residential NA plots in Mohgaon, minutes from Wardha Road.',
    features: ['Internal roads', 'Street lighting', 'Water supply and drainage lines', 'Demarcated plot boundaries', 'Tree plantation'],
    distances: [
      { place: 'Dr. Babasaheb Ambedkar International Airport', value: '15 minutes' },
      { place: 'AIIMS Nagpur', value: '10 minutes' },
      { place: 'MIHAN and Butibori industrial belt', value: '20 minutes' },
    ],
    images: photos('mohgaon', 5, 'Mohgaon'),
  },
  {
    slug: 'anandam-elite-4-shankarpur',
    name: 'Anandam Elite IV',
    area: 'Shankarpur',
    landmark: 'Near Beltarodi',
    rate: 3300,
    rera: null,
    khasra: '46',
    map: null,
    published: false,
    summary: 'Residential plots in Shankarpur, near Beltarodi.',
    features: ['Badminton court', 'Club house', 'Garden areas', 'Wide internal roads', 'Sewage line and drainage', 'Jogging track'],
    images: photos('anandam-elite-4-shankarpur', 6, 'Anandam Elite IV'),
  },
  {
    slug: 'sai-rachna-nagri',
    name: 'Sai Rachna Nagri',
    area: 'Near Samruddhi Mahamarg',
    rate: 1950,
    rera: null,
    khasra: null,
    map: null,
    published: false,
    summary: 'Residential plots near Samruddhi Mahamarg, close to MIHAN and Wardha Road.',
    features: [
      'Demarcated plots in various sizes', '30 ft and 40 ft wide internal roads', 'Drainage and sewage planning', 'Water pipeline provision',
      'Street lighting', 'Landscaped entrance', 'Open green spaces and children’s play area',
    ],
    images: photos('sai-rachna-nagri', 5, 'Sai Rachna Nagri'),
  },
  {
    slug: 'skyline-park',
    name: 'Skyline Park',
    area: 'Near IIIT Nagpur',
    rate: 1200,
    rera: null,
    khasra: null,
    map: 'https://shorturl.at/x5w2e',
    published: false,
    summary: 'A plotted development near IIIT Nagpur, close to MIHAN and Samruddhi Mahamarg.',
    features: ['Landscaped garden', 'Wide internal roads', 'Children’s play area', 'Open space zones', 'Electricity provision', 'Water and drainage lines'],
    distances: [
      { place: 'IIIT Nagpur', value: '5 minutes' },
      { place: 'Samruddhi Mahamarg', value: '10 minutes' },
      { place: 'Wardha Road', value: '12 minutes' },
      { place: 'MIHAN', value: '15 minutes' },
      { place: 'Nagpur Airport', value: '20 minutes' },
    ],
    images: [],
  },
  {
    slug: 'gumgaon',
    name: 'Gumgaon',
    area: 'Gumgaon',
    rate: 1950,
    rera: null,
    khasra: null,
    map: null,
    published: false,
    summary: 'Residential plots in Gumgaon, Nagpur.',
    features: [],
    images: [],
  },
];

export const liveProjects = projects.filter((p) => p.published);
export const rateLabel = (p: Project) => (p.rate === null ? 'Price on request' : `₹${p.rate.toLocaleString('en-IN')} per sq ft`);
export const reraLabel = (p: Project) => (p.rera ? `RERA No. ${p.rera}` : 'Ask us for approval details');
export const placeLabel = (p: Project) => `${p.area}${p.landmark ? `, ${p.landmark.charAt(0).toLowerCase()}${p.landmark.slice(1)}` : ''}`;
/** The first real photo of a project, if the client has sent one. */
export const coverOf = (p: Project) => p.images.find((i) => i.kind === 'photo');

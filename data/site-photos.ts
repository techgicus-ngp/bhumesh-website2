import type { Shot } from '@/components/media/Gallery';

const p = (project: string, n: number) => `/projects/${project}/site-${n}.webp`;
type SitePhoto = Shot & { detail: string };

/** Real photos of the project sites. The first eight are on the homepage, all of them are on the gallery page. */
export const sitePhotos: SitePhoto[] = [
  { src: p('anandam-elite-4-shankarpur', 1), title: 'The layout from the air', detail: 'Anandam Elite IV, Shankarpur', alt: 'Aerial view of concrete roads, marked plots, a garden and the first homes, with the city behind.', position: '50% 80%' },
  { src: p('anandam-elite-4-shankarpur', 6), title: 'Garden and badminton court', detail: 'Anandam Elite IV, Shankarpur', alt: 'Aerial view of a walled garden with a badminton court, play equipment and concrete roads.' },
  { src: p('anandam-elite-4-shankarpur', 3), title: 'Corner of two paved roads', detail: 'Anandam Elite IV, Shankarpur', alt: 'A white two-storey house on a walled corner plot between paved roads.' },
  { src: p('mohgaon', 4), title: 'Street lights and boundaries', detail: 'Mohgaon', alt: 'Rows of white and orange plot boundaries with street lights and buildings behind.' },
  { src: p('anandam-elite-9-10-dongargaon', 1), title: 'Paved internal road', detail: 'Anandam Elite 9 and 10, Dongargaon', alt: 'A man walks along a wide paved road through a plotted layout.' },
  { src: p('sai-rachna-nagri', 4), title: 'Road under construction', detail: 'Sai Rachna Nagri', alt: 'A new road of crushed stone runs to the horizon under a cloudy sky.' },
  { src: p('mohgaon', 3), title: 'Palms along the kerb', detail: 'Mohgaon', alt: 'Young palms planted along the kerb of a plotted layout.' },
  { src: p('anandam-elite-9-10-dongargaon', 2), title: 'Plot boundaries in concrete', detail: 'Anandam Elite 9 and 10, Dongargaon', alt: 'Concrete plot boundaries with the compound wall behind.', position: '50% 70%' },
  { src: p('sai-rachna-nagri', 5), title: 'Open land', detail: 'Sai Rachna Nagri', alt: 'Open levelled land with a boundary wall and a large tree.' },
  { src: p('mohgaon', 5), title: 'Street light at the crossing', detail: 'Mohgaon', alt: 'A tall double street light at a concrete road crossing.' },
  { src: p('anandam-elite-4-shankarpur', 5), title: 'Main road from the air', detail: 'Anandam Elite IV, Shankarpur', alt: 'Aerial view of the main road with a tower under construction beside it.' },
  { src: p('anandam-elite-isasani', 1), title: 'Approach road', detail: 'Anandam Elite, Isasani', alt: 'A levelled road leads to a building on the horizon.' },
  { src: p('anandam-elite-9-10-dongargaon', 3), title: 'Compound wall', detail: 'Anandam Elite 9 and 10, Dongargaon', alt: 'A long plot boundary with the white compound wall behind.', position: '50% 70%' },
];

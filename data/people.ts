/**
 * Photos of the Founder and Gallery pages. Titles use only what can be read in the photo itself.
 * To hide a photo everywhere, set published to false. `children` marks photos that show children.
 */
export type Photo = { file: string; w: number; h: number; title: string; detail?: string; alt: string; part: 'screen' | 'reel' | 'prints'; children?: boolean; published: boolean };

const all: Photo[] = [
  { file: 'team-on-stage', w: 2000, h: 1334, title: 'Together on stage', detail: 'Bhumesh Realtors event', alt: 'A large group cheering on a stage in front of the Bhumesh Realtors logo.', part: 'screen', children: true, published: true },

  { file: 'pride-of-land-2022', w: 1536, h: 1220, title: 'The Pride of Land Award', detail: 'NAREDCO Vidarbha, 2022', alt: 'Eight people on stage with a trophy and a framed certificate under The Pride of Land Award sign.', part: 'reel', published: true },
  { file: 'wall-of-fame-2022', w: 2160, h: 1440, title: 'Wall of Fame', detail: 'Award year 2022', alt: 'A woman in a sari and a man in a white shirt holding a golden trophy in front of Wall of Fame posters.', part: 'reel', published: true },
  { file: 'naredco-award-2025', w: 832, h: 600, title: 'NAREDCO Vidarbha award evening', detail: '2025', alt: 'Six people on stage with a trophy and a framed certificate.', part: 'reel', children: true, published: true },
  { file: 'company-event', w: 832, h: 600, title: 'A welcome with flowers', detail: 'Bhumesh Realtors event', alt: 'A man hands a bouquet to another man on stage while a woman in a green sari looks on.', part: 'reel', published: true },
  { file: 'award-stage', w: 832, h: 600, title: 'On the event stage', alt: 'Two men in jackets and a woman in a gold and red sari standing on a stage.', part: 'reel', published: true },
  { file: 'memento', w: 832, h: 600, title: 'A memento on stage', alt: 'A woman and a man hold a framed photo while four men stand beside them, two of them clapping.', part: 'reel', published: true },

  { file: 'naredco-event', w: 1280, h: 853, title: 'NAREDCO Vidarbha event', alt: 'A man and a woman in dark jackets in front of a wall of sponsor logos.', part: 'prints', published: true },
  { file: 'backstage-family', w: 960, h: 1280, title: 'Backstage', alt: 'A woman in a black sari, a boy in a checked shirt and a man in a black waistcoat, backstage.', part: 'prints', children: true, published: true },
  { file: 'backstage-guest', w: 960, h: 934, title: 'Beside the award frames', alt: 'A woman in a black and gold sari and a man in a patterned jacket beside a table with framed certificates.', part: 'prints', published: true },
  { file: 'backstage-group', w: 832, h: 600, title: 'Behind the stage', alt: 'Two women and two men standing together backstage.', part: 'prints', published: true },
  { file: 'auditorium', w: 832, h: 600, title: 'In the auditorium', alt: 'Four men and a woman standing among the seats of an auditorium.', part: 'prints', published: true },
];
export const photos = all.filter((p) => p.published);
export const photo = (file: string) => photos.find((p) => p.file === file);
export const part = (name: Photo['part']) => photos.filter((p) => p.part === name);

/** The same photo in the form that the galleries use. */
export const shot = (p: Photo) => ({ src: `/people/${p.file}.webp`, alt: p.alt, title: p.title, detail: p.detail, ratio: `${p.w}/${p.h}` });
/** Large enough to be shown big. The others come from originals of only 416 pixels and stay small. */
export const isLarge = (p: Photo) => p.w >= 900;
/** The founder alone, cut from the photo `naredco-event`. */
export const founderPortrait = { src: '/people/founder-portrait.webp', alt: 'Mr. Bhumesh in a dark blue jacket at the NAREDCO Vidarbha event.' };

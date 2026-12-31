/** Facts and answers used on more than one page. Edit them here only. */
export const story = {
  start: 'Mr. Bhumesh started this company in 2018 to close the gap between property seekers and quality developments.',
  today: 'Today we guide first-time buyers and investors at every step, from the first site visit to registration and after.',
  range: 'We work with residential plots across Nagpur, including Wardha Road, MIHAN, Shankarpur and areas near Samruddhi Mahamarg.',
  mission: 'To help people in Nagpur make safe property decisions, with professional and customer-first service in every deal we handle.',
  vision: 'Property buying that is no longer stressful or confusing. Every buyer in Nagpur should have verified listings, honest advice and dedicated help.',
};

export const values = [
  { name: 'Integrity', text: 'Doing the right thing, always.' },
  { name: 'Customer focus', text: 'Your needs at the centre of everything.' },
  { name: 'Reliability', text: 'Available and responsive, even after the deal is closed.' },
  { name: 'Innovation', text: 'Digital tools that make buying land easier.' },
];

export const amenities = [
  'Landscaped gardens', 'Gymnasium', 'Badminton court', 'Indoor games zone', 'Mini theatre', 'Multipurpose hall', 'Temple', 'Football ground',
  'Basketball court', 'Cricket turf', 'Swimming pool', 'Club house', 'Children’s play area', '24x7 security and CCTV', 'Gated community',
];
export const distances = [
  { place: 'DPS School', km: 0 }, { place: 'Outer Ring Road', km: 2 }, { place: 'Mankapur Square', km: 5 }, { place: 'Hingna MIDC', km: 8 },
  { place: 'Sitabuldi / Zero Mile Metro', km: 9 }, { place: 'Nagpur Railway Station', km: 10 }, { place: 'Airport', km: 14 }, { place: 'AIIMS / MIHAN', km: 18 },
];
export const buySteps = [
  { name: 'Enquire', text: 'Call, WhatsApp or fill the form.' },
  { name: 'Visit free', text: 'We arrange a free site visit.' },
  { name: 'Book', text: 'A small token reserves your plot and is adjusted in the final payment.' },
  { name: 'Papers and loan', text: 'We help with documents and bank loans.' },
  { name: 'Register', text: 'Registration takes 7 to 15 working days after full payment and documents.' },
];
export const reasons = [
  { name: 'Clear dealing', text: 'Open communication and no hidden charges.' },
  { name: 'Many locations', text: 'Plots on Wardha Road, near MIHAN, Shankarpur and near Samruddhi Mahamarg.' },
  { name: 'Local knowledge', text: 'A Nagpur team that knows the local market.' },
  { name: 'Legal support', text: 'In-house help with documents and registration.' },
  { name: 'After-sale service', text: 'We stay available after the deal is done.' },
];
/** What is under and around a plot, in the order of the 3D section. */
export const plotLayers = [
  { key: 'home', name: 'The finished plot', text: 'A marked plot on two roads, with every service in place and room for the home you decide to build.' },
  { key: 'boundary', name: 'Boundary', text: 'Every plot is marked on the ground.' },
  { key: 'roads', name: 'Roads', text: '30 ft and 40 ft wide internal roads.' },
  { key: 'water', name: 'Water', text: 'Water supply lines for the layout.' },
  { key: 'drainage', name: 'Drainage', text: 'Underground drainage and sewage lines.' },
  { key: 'power', name: 'Power', text: 'Electricity connection and street lights.' },
  { key: 'green', name: 'Green space', text: 'Garden and children’s play area.' },
  { key: 'all', name: 'All layers', text: 'The whole plot taken apart, from the drainage line to the garden.' },
] as const;
export type PlotLayer = (typeof plotLayers)[number]['key'];

/** The 10 questions from the PDF. Question 10 no longer promises appreciation, as the brief asks. */
export const faqs = [
  { q: 'What types of plots do you offer?', a: 'We offer residential and investment plots, including NMRDA approved, NA sanctioned and RERA registered layouts across Nagpur.' },
  { q: 'Are your plots legally approved?', a: 'Yes, all our plots are either NMRDA approved or NA sanctioned, and we also ensure RERA compliance for all major layouts. Ask us for the approval details of any project before you book.' },
  { q: 'What amenities are provided in your layouts?', a: 'Our plot layouts typically include cement roads, drainage and sewage systems, street lighting, garden and play areas, an entrance gate and boundary wall, and water and electricity connectivity.' },
  { q: 'Do you provide EMI or loan assistance?', a: 'Yes, we offer EMI options and help you get bank loans. Our team helps you through every step of the process.' },
  { q: 'Can I visit the site before booking?', a: 'Yes. We arrange free site visits so that you can check the plot layout, the location and the surroundings before you decide.' },
  { q: 'Is there a booking amount or token required?', a: 'Yes, a small token amount reserves a plot. The amount depends on the project and is fully adjusted in the final payment.' },
  { q: 'Are there any hidden charges?', a: 'No hidden charges. We keep pricing, documentation and development fees fully transparent.' },
  { q: 'How soon can I register the plot after booking?', a: 'Once the payment is cleared and the documents are complete, registration takes 7 to 15 working days.' },
  { q: 'What locations do you cover in Nagpur?', a: 'We have projects near Besa, Wardha Road, Samruddhi Highway, Beltarodi, Shankarpur and IIIT Nagpur, among other areas.' },
  { q: 'Why should I invest in a plot instead of an apartment?', a: 'A plot gives you freedom in how and when you build, and it costs less to maintain than an apartment. It suits families who plan to build their own home.' },
];

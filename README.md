# Bhumesh Realtors website

Next.js 14, React 18, TypeScript, Tailwind CSS, GSAP, Framer Motion, Lenis and React Three Fiber.

```bash
npm install
npm run dev                    # http://localhost:3000
npm run build && npm start     # the real, fast version
npm run typecheck
npm run photos                 # after adding or changing a photo
```

## Before going live

1. **Visit form.** Copy `.env.example` to `.env.local` and set `VISIT_WEBHOOK_URL` to the address that receives enquiries (Google Apps Script, Firebase function or CRM). Until it is set, the form offers to send the filled details on WhatsApp.
2. **Site address.** Set `NEXT_PUBLIC_SITE_URL` if the domain is not https://bhumeshrealtors.com.
3. Work through "Confirm with the client" below.

## Where things are

| What | File |
| --- | --- |
| Rates, RERA numbers, maps, photos of each project. `published: false` hides a project | `data/projects.ts` |
| Phone, email, address, social and menu links, company numbers | `data/site.ts` |
| Company story, values, amenities, buying steps, reasons, questions, plot layers | `data/copy.ts` |
| Site photos of the homepage and gallery | `data/site-photos.ts` |
| Photos of people. `published: false` hides a photo everywhere | `data/people.ts` |
| Map areas, landmarks and roads | `data/places.ts` |
| Colours, typefaces, type scale | `tailwind.config.ts` |
| Buttons, form fields, links, photo frames | `app/globals.css` |
| Entrance motion | `app/motion.css`, `components/motion/MotionRoot.tsx` |
| The marker that follows the mouse. `data-cursor="View"` gives it a word | `components/motion/Cursor.tsx` |
| Rows of photos that end on one line | `lib/justify.ts` |
| Homepage sections, in order | `app/page.tsx`, `components/sections/`, `components/hero/` |
| Inner pages | `components/pages/` |
| 3D plot | `components/plot3d/` (`choreography.ts` holds the camera and state of every layer) |
| Page titles, descriptions, share pictures | `lib/meta.ts` |
| Delivery of the visit form | `app/api/visit/route.ts` |

### Adding photos

1. Put the picture (WebP) in `public/projects/<slug>/` or `public/people/`.
2. Add it to `data/projects.ts`, `data/people.ts` or `data/site-photos.ts`.
3. Run `npm run photos`. It makes AVIF and WebP files in every width and records the size.
4. For the first photo of a project, also save a 1200 x 630 `share.jpg` in its folder. WhatsApp and Facebook show it.

A project with a photo becomes a large card by itself. A project without one stands in the list below, with its place on the map. The first photo of Shree Ram Empire also opens its section on the homepage.

## Design system

- **Colours.** Navy `#10263B`, ivory `#F8F6F1`, charcoal `#242A2E`, sandstone `#D9C6AB`, beige `#EDE5D9`, grey `#E8E8E5`, terracotta `#B66C4E`, gold `#B99A65`. Text and buttons use a deeper terracotta, `#9A5439`, because the lighter one is too weak on ivory for easy reading. Gold is used on navy only.
- **Type.** Gilda Display for headings, Manrope for everything else. Both are served from this site.
- **Motion.** `data-reveal="heading | photo | fade | rule"`, `data-parallax`, `data-draw`. GSAP does what follows the scroll, Framer Motion what enters and leaves, CSS the rest. Everything stands still with "reduce motion".

## What changed from version 1

| Before | Now |
| --- | --- |
| Twelve 3D stages behind the whole homepage, each in its own strong colour, most of them pinned | One 3D scene, the plot and its layers, which the visitor controls. Normal scrolling everywhere |
| Logo film of 180 frames as the opening (7.9 MB of files) | The real photo of a finished home at Anandam Elite IV with a survey line around its garden |
| Plot models: soil, kerbs, roads, pipes, lamps, garden, home | Kept, with new light, a neutral model base and white neighbouring volumes |
| Toy scenes: number tiles, tower, folding plan, turntable, phone, car, key, eagle, photo boards | Removed. Their facts stay as text, photos, a scale drawing and a map |
| Drawn plot grids for projects without photos | The real position of the project on a map |
| Founder and Gallery as pinned films with bars, beam and curtain | A magazine feature and a photo gallery |
| `boards/`, `still/`, `anatomy/`, `cinema/`, `logo/`, `people/m/` | Replaced by `public/photos/`, made by `npm run photos` |

Unchanged: all addresses and section links (`/#projects`, `/#faq` and so on), rates, RERA and Khasra numbers, map links, questions and answers, the EMI formula, the form with its checks and WhatsApp fallback, statistics events, page titles, sitemap and structured data. New in the calculator: total interest and total paid.

## Next.js version

The site stays on 14.2.35, the last 14 release. `npm audit` lists open notices for the whole 14 line. The picture service, which several of them are about, is switched off in `next.config.mjs`, and the site has no middleware, rewrites or server actions. Some denial-of-service notices for the App Router stay open, so plan the move to a supported version together with React 19 and React Three Fiber 9.

## Confirm with the client

- **Shree Ram Empire** has no photo. Neither have Sumukh Enclave, Anandam Elite 5 and 6, Gotal Panjari, Narayana Space II and Sonurli.
- **Rates.** Dongargaon is 2,075 here and in the PDF (which also says 1,950), but the live website showed 2,175. Isasani: 2,100 and 1,750 in the PDF. Waranga: 1,375 and 1,200. The site uses the first of each pair.
- **Founder's name.** The site says "Mr. Bhumesh" (`founder` in `data/site.ts`). The live website gives a full name.
- **Children.** Three photos show children (`children: true` in `data/people.ts`). One of them, `team-on-stage`, is large on the homepage. Get the parents' permission, and that of guests and photographers.
- **Hidden projects.** The opening photo and some site photos are of Anandam Elite IV, Mohgaon and Sai Rachna Nagri, whose project pages are still hidden.
- **Enlarged photos.** The opening photo, the founder's portrait and eight event photos were enlarged to twice their size with an upscaler that sharpens but adds no content. Six of them came from only 416 x 300 pixels. Larger originals would still be better.
- **Trimmed photos.** `scripts/make-photos.mjs` cuts a lens smudge from the Isasani photos, a hand from the edge of one Dongargaon photo, and a parked trolley from the side of the opening photo. The originals are unchanged.
- **Map pins.** Only Waranga was read from the client's map link. The others stand at the village or suburb, and Dongargaon is approximate.
- **Layout plans.** The Isasani drawing still has its "Not valid for execution of sale-deeds" stamp.
- **WhatsApp number.** 919523952308.
- **Privacy policy and terms.** Written for this site and not checked by a lawyer.

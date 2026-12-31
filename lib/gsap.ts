import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  // Phone address bars change the height while scrolling. Ignore that.
  ScrollTrigger.config({ ignoreMobileResize: true });
}
export { gsap, ScrollTrigger };

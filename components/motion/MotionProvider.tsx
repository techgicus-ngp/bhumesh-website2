'use client';
import { LazyMotion, MotionConfig } from 'framer-motion';

const features = () => import('./features').then((m) => m.default);
/** Framer Motion handles only what enters and leaves the page (menu, filters, form answer). Its features load after the page. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={features} strict><MotionConfig reducedMotion="user">{children}</MotionConfig></LazyMotion>;
}

'use client';
import { useEffect, useState } from 'react';

let visited = false;
/** A new page fades in from the ivory ground. The first page of a visit is shown at once. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [next] = useState(() => typeof window !== 'undefined' && visited);
  useEffect(() => { visited = true; }, []);
  return <div className={next ? 'page-in' : undefined}>{children}</div>;
}

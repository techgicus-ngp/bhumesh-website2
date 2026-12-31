/** Prefix for files in /public. Set NEXT_PUBLIC_ASSET_BASE when they are served from a CDN. */
const base = process.env.NEXT_PUBLIC_ASSET_BASE || '';
export const asset = (path: string) => `${base}${path}`;

export const isPhone = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let webgl: boolean | null = null;
/** True when the browser can run the live 3D scenes. */
export function canRun3D() {
  if (webgl !== null) return webgl;
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    webgl = !!gl;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webgl = false;
  }
  return webgl;
}

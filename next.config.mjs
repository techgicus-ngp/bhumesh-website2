/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Every picture is already saved in the right sizes. Switching the image service off also closes it to abuse.
  images: { unoptimized: true },
  async headers() {
    const rule = (value) => (source) => ({ source, headers: [{ key: 'Cache-Control', value }] });
    return [
      // Textures, fonts and the logo never change under the same name.
      ...['/textures/:path*', '/fonts/:path*', '/brand/:path*'].map(rule('public, max-age=31536000, immutable')),
      // A photo can be replaced by a better one, so browsers check again after a week.
      ...['/photos/:path*', '/plot/:path*'].map(rule('public, max-age=604800, stale-while-revalidate=2592000')),
    ];
  },
};
export default nextConfig;

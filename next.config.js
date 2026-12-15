/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Camera originals in /public/photos are resized on request. Cached for 31 days.
  images: { minimumCacheTTL: 2678400, formats: ['image/webp'] },
  eslint: { ignoreDuringBuilds: true },
  async redirects() {
    return [
      { source: '/contact', destination: '/quote', permanent: true },
      { source: '/portfolio', destination: '/work', permanent: true },
      { source: '/fleet', destination: '/commercial', permanent: true },
    ]
  },
}
module.exports = nextConfig

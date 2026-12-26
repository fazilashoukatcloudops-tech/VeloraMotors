/** @type {import('next').NextConfig} */
const catalog = process.env.CATALOG_API_INTERNAL_URL || 'http://localhost:3001';
const booking = process.env.BOOKING_API_INTERNAL_URL || 'http://localhost:3002';

const nextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  async rewrites() {
    return [
      { source: '/api/cars', destination: `${catalog}/api/cars` },
      { source: '/api/cars/:path*', destination: `${catalog}/api/cars/:path*` },
      { source: '/api/bookings/:path*', destination: `${booking}/api/bookings/:path*` },
    ];
  },
};
export default nextConfig;

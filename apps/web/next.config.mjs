/** @type {import("next").NextConfig} */
const catalog = process.env.CATALOG_API_INTERNAL_URL || "http://localhost:3001";
const booking = process.env.BOOKING_API_INTERNAL_URL || "http://localhost:3002";

const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async rewrites() {
    return [
      { source: "/api/cars", destination: `${catalog}/api/cars` },
      { source: "/api/cars/:path*", destination: `${catalog}/api/cars/:path*` },
      { source: "/api/bookings/:path*", destination: `${booking}/api/bookings/:path*` },
      { source: "/api/admin/cars", destination: `${catalog}/api/admin/cars` },
      { source: "/api/admin/cars/:path*", destination: `${catalog}/api/admin/cars/:path*` },
      { source: "/api/admin/bookings", destination: `${booking}/api/admin/bookings` },
      { source: "/api/admin/test-drives/:path*", destination: `${booking}/api/admin/test-drives/:path*` },
      { source: "/api/admin/reservations/:path*", destination: `${booking}/api/admin/reservations/:path*` },
      { source: "/api/admin/stats", destination: `${booking}/api/admin/stats` },
    ];
  },
};
export default nextConfig;

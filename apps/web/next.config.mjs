/** @type {import("next").NextConfig} */
const CAT = process.env.CATALOG_API_INTERNAL_URL || "http://localhost:3001";
const BKG = process.env.BOOKING_API_INTERNAL_URL || "http://localhost:3002";
const cfg = {
  output: "standalone",
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
  async rewrites() {
    return [
      { source: "/api/cars", destination: `${CAT}/api/cars` },
      { source: "/api/cars/:p*", destination: `${CAT}/api/cars/:p*` },
      { source: "/api/bookings/:p*", destination: `${BKG}/api/bookings/:p*` },
      { source: "/api/admin/cars", destination: `${CAT}/api/admin/cars` },
      { source: "/api/admin/cars/:p*", destination: `${CAT}/api/admin/cars/:p*` },
      { source: "/api/admin/bookings", destination: `${BKG}/api/admin/bookings` },
      { source: "/api/admin/test-drives/:p*", destination: `${BKG}/api/admin/test-drives/:p*` },
      { source: "/api/admin/reservations/:p*", destination: `${BKG}/api/admin/reservations/:p*` },
      { source: "/api/admin/stats", destination: `${BKG}/api/admin/stats` },
    ];
  },
};
export default cfg;

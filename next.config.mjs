/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Serve modern formats where supported; falls back automatically.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 750, 1080, 1200, 1920],
    imageSizes: [240, 320, 480, 640],
  },
};
export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Deployed on Vercel: pages are still statically pre-rendered (SSG), but
  // Vercel's Image Optimization is enabled (no `output: export`, so images
  // are optimized/resized/served as modern formats automatically).
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  // Smaller client bundles: only the icons/animation primitives actually used
  // are bundled, instead of the whole library.
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;

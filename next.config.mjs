/** @type {import('next').NextConfig} */
// Plain JS (not .ts): Hostinger's build server has an old glibc, so Next.js
// falls back to the WASM compiler, which cannot load a TypeScript config.
const nextConfig = {
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;

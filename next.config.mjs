/** @type {import('next').NextConfig} */
// Plain JS (not .ts): Hostinger's build server has an old glibc, so Next.js
// falls back to the WASM compiler, which cannot load a TypeScript config.
const nextConfig = {
  trailingSlash: true,
  // The ad landing page. The ads link to /Web-Design-And-Development/, and
  // any other mix of capitals or small letters opens the same page.
  async rewrites() {
    return [
      {
        source: "/web-design-and-development/",
        destination: "/web-design-and-development/",
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
};

export default nextConfig;

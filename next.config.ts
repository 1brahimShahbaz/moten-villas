import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Dev only: let phones/laptops on the local network open `npm run dev`
  // via this machine's IP (e.g. http://192.168.18.117:3000). Without this,
  // Next blocks its dev scripts for non-localhost origins and the page never
  // hydrates. Has no effect on production builds.
  allowedDevOrigins: ["192.168.18.*", "192.168.1.*", "192.168.0.*", "10.0.0.*"],
  images: {
    // Imagery is served pre-sized from the source CDN (see src/lib/images.ts),
    // so Next's optimiser is bypassed. Switch this off once real project
    // photography lives in /public or a CMS with its own transforms.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "www.motenvillas.com" },
    ],
  },
};

export default nextConfig;

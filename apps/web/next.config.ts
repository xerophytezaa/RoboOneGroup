import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export untuk deployment Rp 0 di Cloudflare Pages
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

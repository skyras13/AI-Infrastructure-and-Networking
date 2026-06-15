import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export so the course can be hosted anywhere
  // (Vercel, Netlify, GitHub Pages, plain file server) with no Node server.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

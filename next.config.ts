import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Not: parkeustam.com -> www.parkeustam.com 301 yönlendirmesi
  // Cloudflare Dashboard > Rules > Redirect Rules üzerinden yönetilir.
};

export default nextConfig;

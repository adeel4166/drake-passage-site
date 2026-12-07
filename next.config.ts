import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/products/rice/basmati-1121-steam-:grade(single|double)", destination: "/products/rice/basmati-1121-steam", permanent: true },
    ];
  },
};

export default nextConfig;

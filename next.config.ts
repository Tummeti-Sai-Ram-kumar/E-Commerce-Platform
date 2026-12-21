import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.dummyjson.com',
        pathname: '/**', // match all paths
      },
      {
        protocol: 'https',
        hostname: 'images.stockx.com',
        pathname: '/**', // match all paths
      },
      {
        protocol: 'https',
        hostname: 'image.goat.com',
        pathname: '/**', // match all paths
      }
    ],
    qualities: [25, 50, 75, 100],
  },
};

export default nextConfig;

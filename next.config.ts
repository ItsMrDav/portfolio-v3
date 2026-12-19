import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  
  // Enable modern image formats for better compression
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  
  // Optimize package imports - helps with tree-shaking Three.js/Drei
  experimental: {
    optimizePackageImports: ['@react-three/drei', 'gsap', 'three'],
  },
  
  // Remove console logs in production
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for Cloudflare Pages
  output: 'export',
  
  // Disable image optimization for static export
  images: {
    unoptimized: true,
  },
  
  // Enable trailing slashes for better Cloudflare Pages compatibility
  trailingSlash: true,
  
  // Optimize for Cloudflare Pages
  // assetPrefix: process.env.NODE_ENV === 'production' ? 'https://aetier.com' : '',
  
  // Enable compression
  compress: true,
  
  // Disable x-powered-by header
  poweredByHeader: false,
  
  // Disable ESLint during build for Cloudflare deployment
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Disable TypeScript type checking during build
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;

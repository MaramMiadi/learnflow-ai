import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  experimental: {
    // any needed Next 16 features
  },
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'minio' },
      { protocol: 'https', hostname: '**' }
    ]
  }
};

export default nextConfig;

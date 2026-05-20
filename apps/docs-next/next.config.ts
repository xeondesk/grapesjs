import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  
  // Enable static export for Vercel deployment
  output: process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true' ? 'export' : undefined,
  
  // Configure image optimization
  images: {
    unoptimized: process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true' ? true : false,
  },

  // Webpack configuration for handling special files
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      os: false,
    }
    return config
  },

  // Redirect old VuePress paths to new Next.js routes
  async redirects() {
    return [
      {
        source: '/guide/:path*',
        destination: '/docs/guide/:path*',
        permanent: true,
      },
      {
        source: '/api/:path*',
        destination: '/docs/api/:path*',
        permanent: true,
      },
    ]
  },

  // Custom headers for optimal caching
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ]
  },
}

export default nextConfig

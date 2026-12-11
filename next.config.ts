import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/search', destination: '/', permanent: false },
      { source: '/search/:path*', destination: '/', permanent: false },
      { source: '/flights', destination: '/', permanent: false },
      { source: '/flights/:path*', destination: '/', permanent: false },
      { source: '/hotels', destination: '/', permanent: false },
      { source: '/hotels/:path*', destination: '/', permanent: false },
      { source: '/booking', destination: '/', permanent: false },
      { source: '/booking/:path*', destination: '/', permanent: false },
      { source: '/confirmation', destination: '/', permanent: false },
      { source: '/confirmation/:path*', destination: '/', permanent: false },
      { source: '/account', destination: '/', permanent: false },
      { source: '/account/:path*', destination: '/', permanent: false },
      { source: '/about', destination: '/', permanent: false },
      { source: '/contact', destination: '/', permanent: false },
      { source: '/help', destination: '/', permanent: false },
      { source: '/press', destination: '/', permanent: false },
      { source: '/privacy', destination: '/', permanent: false },
      { source: '/terms', destination: '/', permanent: false },
      { source: '/baggage', destination: '/', permanent: false },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'X-Powered-By', value: '' },
        ],
      },
    ]
  },
}

export default nextConfig

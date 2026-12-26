/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  compress: true,
  // Remove X-Powered-By header — reduces attack surface & cleaner SEO
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      }
    ],
    minimumCacheTTL: 2592000, // 30 days cache for images (was 60s) — reduces server load & improves LCP
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // SEO headers — security + caching improves Google ranking signals
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'coronamarineparts.com',
          },
        ],
        destination: 'https://www.coronamarineparts.com/:path*',
        permanent: true,
      },
      {
        source: '/brand/kongsberg%20',
        destination: '/brand/kongsberg',
        permanent: true,
      },
      {
        source: '/brand/mitsubishi%20eletric',
        destination: '/brand/mitsubishi-electric',
        permanent: true,
      },
      {
        source: '/brand/mitsubishi-eletric',
        destination: '/brand/mitsubishi-electric',
        permanent: true,
      },
      {
        source: '/brand/rolls%20royce',
        destination: '/brand/rolls-royce',
        permanent: true,
      },
      {
        source: '/brand/schinder%20electric%20',
        destination: '/brand/schneider-electric',
        permanent: true,
      },
      {
        source: '/brand/schinder%20electric',
        destination: '/brand/schneider-electric',
        permanent: true,
      },
      {
        source: '/brand/schneider%20electric',
        destination: '/brand/schneider-electric',
        permanent: true,
      },
      {
        source: '/products/automation',
        destination: '/products/marine-automation',
        permanent: true,
      },
      {
        source: '/products/safety',
        destination: '/products/fire-and-safety',
        permanent: true,
      },
      {
        source: '/products/engine-spare-parts',
        destination: '/products/engine-alarms',
        permanent: true,
      },
      {
        source: '/products/electronics',
        destination: '/products/industrial-electronics',
        permanent: true,
      },
      {
        source: '/products/fire-alarm',
        destination: '/products/fire-detection-spares',
        permanent: true,
      },
      {
        source: '/products/fire-detection',
        destination: '/products/fire-detection-spares',
        permanent: true,
      },
      {
        source: '/products/fire-alaram',
        destination: '/products/fire-detection-spares',
        permanent: true,
      },
      {
        source: '/products/fire-alaram-system',
        destination: '/products/fire-detection-spares',
        permanent: true,
      },
      {
        source: '/sitemap_index.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/products/marine-fire-alaram-system',
        destination: '/products/marine-fire-alarm-system',
        permanent: true,
      },
      {
        source: '/product/fire-alarm',
        destination: '/products/marine-fire-alarm-system',
        permanent: true,
      },
      {
        source: '/product/fire-alaram',
        destination: '/products/marine-fire-alarm-system',
        permanent: true,
      },
      {
        source: '/product/marine-fire-alarm-system',
        destination: '/products/marine-fire-alarm-system',
        permanent: true,
      },
      {
        source: '/product/odme',
        destination: '/products/odme-oil-discharge-monitoring',
        permanent: true,
      },
      {
        source: '/product/mew113-microprocessor-cpu-control-board',
        destination: '/product/mew113-marine-automation-system-control-pcb',
        permanent: true,
      },
      {
        source: '/product/hyundai-nor-control-sau-8810-marine-signal-acquisition-unit',
        destination: '/product/hyundai-nor-control-sau-8810-signal-acquisition-unit',
        permanent: true,
      },
      {
        source: '/product/norcontrol-automation-sau-8810-marine-engine-signal-acquisition-unit',
        destination: '/product/hyundai-nor-control-sau-8810-signal-acquisition-unit',
        permanent: true,
      },
      {
        source: '/product/royce-dual-pump-control-panel-module-for-marine-applications',
        destination: '/brand/rolls-royce',
        permanent: true,
      },
      {
        source: '/products/fire-alarm-system',
        destination: '/products/fire-detection-spares',
        permanent: true,
      },
      {
        source: '/products/engine-alarm-monitoring-systems',
        destination: '/products/engine-alarms',
        permanent: true,
      },
      {
        source: '/products/marine-automation-pcb-cards',
        destination: '/products/pcb-cards',
        permanent: true,
      },
      {
        source: '/brands/marine-automation',
        destination: '/brands',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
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
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        // Long cache for static assets — improves Core Web Vitals
        source: '/(.*)\\.(jpg|jpeg|png|webp|avif|svg|ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Cache for fonts
        source: '/(.*)\\.(woff|woff2|ttf|otf)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
  webpack: (config, { isServer }) => {
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
    };
    
    // Client-side fallbacks for browser-only execution
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }
    return config;
  },
  turbopack: {},
}

export default nextConfig
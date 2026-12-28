/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Sanity CDN resizes/formats images; bypass Vercel Image Optimization (402 on Hobby)
    loader: 'custom',
    loaderFile: './lib/sanityLoader.js',
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 7,
    localPatterns: [
      {
        pathname: '/**',
      },
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
};

export default nextConfig;

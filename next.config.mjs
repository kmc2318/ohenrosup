/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/ohenrosup',
  assetPrefix: '/ohenrosup/',
};

export default nextConfig;
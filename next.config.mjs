/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Enable static exports for deployment
  output: 'standalone',
  // Environment variables that should be available at build time
  env: {
    // Add any build-time environment variables here
  },
  // Images configuration if you add any
  images: {
    domains: ['example.com'], // Add domains where you host images
  },
}

// ES module export
export default nextConfig;
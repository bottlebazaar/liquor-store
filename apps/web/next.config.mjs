/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'your-production-domain.com'],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
}

export default nextConfig

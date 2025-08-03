/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: false,
  
  // API proxy configuration for backend communication
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://backend:8000/:path*'
      }
    ]
  },
  
  // Container compatibility settings
  experimental: {
    esmExternals: false
  },
  
  // Output configuration for container environment
  output: 'standalone',
  
  // Disable telemetry in container
  telemetry: false,
  
  // Environment variable configuration
  env: {
    HOSTNAME: '0.0.0.0',
    PORT: '3000'
  }
}

module.exports = nextConfig 
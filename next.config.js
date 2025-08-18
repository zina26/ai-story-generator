/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // 允许在生产构建期间忽略 ESLint 错误
    ignoreDuringBuilds: true,
  },
  typescript: {
    // 允许在生产构建期间忽略 TypeScript 错误
    ignoreBuildErrors: true,
  },
}

module.exports = nextConfig

/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production'

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(isProd && {
    basePath: '/DS200-PersonalWebsite',
    assetPrefix: '/DS200-PersonalWebsite/',
  }),
}

module.exports = nextConfig

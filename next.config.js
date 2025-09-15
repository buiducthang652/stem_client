/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost', 'stem.hnue.edu.vn'],
  },
  reactStrictMode: true,
  webpack: (config) => {
    config.module.rules.push({
      test: /\.json$/,
      type: 'json',
    })
    return config
  },
}

module.exports = nextConfig 
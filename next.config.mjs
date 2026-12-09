/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // vgpu: .wgsl files are prepared at build time by the @vgpu/wgsl loader.
  webpack(config) {
    config.module.rules.push({
      test: /\.wgsl$/,
      loader: '@vgpu/wgsl/loader-webpack',
    })
    return config
  },
}

export default nextConfig

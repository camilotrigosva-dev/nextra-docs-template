const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
})

const baseConfig = withNextra()

module.exports = {
  ...baseConfig,
  async headers() {
    const prev = baseConfig.headers ? await baseConfig.headers() : []
    return [
      ...prev,
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'ALLOWALL' },
          { key: 'Content-Security-Policy', value: 'frame-ancestors *' },
        ],
      },
    ]
  },
}

/** @type {import('next').NextConfig} */

import nextra from 'nextra';

const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  transpilePackages: ['@app/ui'],
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  trailingSlash: true,
  // GitHub Pages serves from /national-ag-core/docs/
  basePath: isProd ? '/national-ag-core/docs' : '',
  assetPrefix: isProd ? '/national-ag-core/docs' : '',
};

const withNextra = nextra({
  latex: true,
  search: {
    codeblocks: false,
  },
});

export default withNextra(nextConfig);

import withMDX from '@next/mdx';

const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['ts', 'tsx', 'mdx'],
};

export default withMDX()(nextConfig);

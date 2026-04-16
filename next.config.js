/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  productionBrowserSourceMaps: false,
  webpack: (config, { isServer, dev }) => {
    // Suppress unused optional peer dependencies from UI Kit internals
    ['@react-native-async-storage/async-storage', 'viem', 'viem/chains', 'thirdweb/chains', 'thirdweb/react', '@solana/kit', '@solana/sysvars', '@solana-program/token-2022', 'x402', '@coinbase/wallet-sdk', '@walletconnect/ethereum-provider'].forEach(pkg => { config.resolve.alias[pkg] = false; });
    if (!dev && !isServer) config.devtool = false;
    return config;
  },
};

module.exports = nextConfig;

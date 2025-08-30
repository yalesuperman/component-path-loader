import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  webpack: (
    config,
    { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }
  ) => {
    if (dev) {
      config.module.rules.push({
        test: /\.(jsx|js|tsx)$/,
        exclude: /node_modules/,
        use: [
          'component-path-loader',
        ],
      });
    }
    return config
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['sqlite3'],
  webpack: (config) => {
    config.externals.push({
      'sqlite3': 'commonjs sqlite3',
    });
    return config;
  },
};

export default nextConfig;

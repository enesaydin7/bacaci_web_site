import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    allowedRevalidateHeaderKeys: ['*'],
    serverActions: {
      bodySizeLimit: "10mb"
    }
  },
  allowedDevOrigins: ['192.168.1.14', 'localhost']
};

export default nextConfig;

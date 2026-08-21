import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  distDir: ".next-build",
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;

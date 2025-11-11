import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: "./", // 👈 tells Next.js this is the correct project root
  },
};

export default nextConfig;

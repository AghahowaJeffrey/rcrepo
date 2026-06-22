import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // An unrelated package-lock.json in the parent ($HOME) directory makes
  // Next.js misdetect the workspace root — pin it explicitly to this project.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;

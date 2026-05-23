import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin Turbopack's workspace root to this project so it doesn't get
  // confused by a stray lockfile in the parent directory (which would
  // otherwise make Tailwind resolve from /home/toni instead of here).
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;

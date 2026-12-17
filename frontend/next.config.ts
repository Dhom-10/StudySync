import type { NextConfig } from "next";
import { join } from "node:path";

// The public demo (on Vercel, or NEXT_PUBLIC_DEMO=1) serves the backend from this app's own /api route with sample
// data, so it needs no separate server. Locally the app talks to the backend on port 4000 as before.
const demo = process.env.VERCEL === "1" || process.env.NEXT_PUBLIC_DEMO === "1";

const nextConfig: NextConfig = {
  // The repo root has its own package-lock.json (for `npm run dev` there); this app's root is this folder.
  // The demo also compiles ../backend, so it widens the root to the repo.
  turbopack: {
    root: demo ? join(__dirname, "..") : __dirname,
  },
  ...(demo && {
    outputFileTracingRoot: join(__dirname, ".."),
    env: { NEXT_PUBLIC_DEMO: "1", NEXT_PUBLIC_API_URL: "/api" },
    // The backend imports its own files as "./x.js" (Node ESM); the demo build (webpack) maps those to the .ts files.
    webpack: (config: { resolve: { extensionAlias?: Record<string, string[]> } }) => {
      config.resolve.extensionAlias = { ".js": [".ts", ".js"] };
      return config;
    },
  }),
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;

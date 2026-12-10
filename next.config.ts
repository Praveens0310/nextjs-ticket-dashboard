import type { NextConfig } from "next";

// Static export so the app can be served from GitHub Pages.
// (Vercel is not connected for this account, so Vercel deployment is not
// available without an interactive sign-in.)
// NEXT_PUBLIC_BASE_PATH is set to /nextjs-ticket-dashboard only for the
// GitHub Pages build, because project pages are served under that path.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
};

export default nextConfig;

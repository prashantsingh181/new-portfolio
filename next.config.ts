import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Inline Tailwind's small stylesheet into the HTML: removes the
    // render-blocking CSS request for first-time visitors (most recruiters).
    inlineCss: true,
  },
};

export default nextConfig;

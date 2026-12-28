import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  allowedDevOrigins:[
    "localhost:3000",
		"192.168.1.8:3000",
		"192.168.1.8",
		"rudra-mojiiro.shares.zrok.io",
		"rudra-mojiiro.share.zrok.io",
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

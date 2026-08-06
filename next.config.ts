import type { NextConfig } from "next";

const isCloudflarePagesStatic = process.env.CF_PAGES_STATIC === "1";

const cloudflarePagesStaticConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  typescript: {
    tsconfigPath: "./tsconfig.pages.json",
  },
};

const nextConfig: NextConfig = {
  ...(isCloudflarePagesStatic ? cloudflarePagesStaticConfig : {}),
};

export default nextConfig;

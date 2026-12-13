import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@roi-calculator/engine", "@roi-calculator/catalog"],
  // Static export for Cloudflare Pages; no remote images.
  images: { unoptimized: true },
  output: "export",
  webpack(cfg) {
    // exceljs -> unzipper requires the AWS SDK only for reading from S3, which this app never does.
    cfg.resolve.alias = { ...cfg.resolve.alias, "@aws-sdk/client-s3": false };
    // Workspace packages use NodeNext-style ".js" specifiers for ".ts" sources.
    cfg.resolve.extensionAlias = { ".js": [".ts", ".tsx", ".js"] };
    return cfg;
  },
};

export default config;

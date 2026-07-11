import type { NextConfig } from "next";

// GitHub Pages ではリポジトリ名がURLのサブパスになる (https://<user>.github.io/intern-journal/)
// ローカル開発時は basePath なしで動かしたいので、CI(GitHub Actions)上でのみ付与する
const repoName = "intern-journal";
const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const basePath = isGithubActions ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;

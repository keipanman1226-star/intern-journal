import type { NextConfig } from "next";

// GitHub Pages(プロジェクトサイト)は https://<user>.github.io/<repo>/ 配下で
// 配信されるため、Actions でのビルド時のみ basePath を付与する。
// ローカルの `npm run build` 検証時は付与しない(GITHUB_PAGES=true を渡さない)。
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = "intern-journal";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isGithubPages ? `/${repoName}` : "",
  assetPrefix: isGithubPages ? `/${repoName}/` : "",
};

export default nextConfig;

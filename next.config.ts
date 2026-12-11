import { execSync } from "node:child_process";
import type { NextConfig } from "next";

function getCommitSha(): string {
  if (process.env.NEXT_PUBLIC_COMMIT_SHA) {
    return process.env.NEXT_PUBLIC_COMMIT_SHA.slice(0, 7);
  }
  if (process.env.GITHUB_SHA) {
    return process.env.GITHUB_SHA.slice(0, 7);
  }
  try {
    return execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();
  } catch {
    return "local";
  }
}

function getBuildTime(): string {
  if (process.env.NEXT_PUBLIC_BUILD_TIME) {
    return process.env.NEXT_PUBLIC_BUILD_TIME;
  }
  try {
    // Deterministic across client & server build passes (prevents React hydration mismatch)
    return execSync("git log -1 --format=%cI", { encoding: "utf8" }).trim();
  } catch {
    return "2026-12-11T00:00:00Z";
  }
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    inlineCss: true,
  },
  env: {
    NEXT_PUBLIC_BUILD_TIME: getBuildTime(),
    NEXT_PUBLIC_COMMIT_SHA: getCommitSha(),
  },
};

export default nextConfig;

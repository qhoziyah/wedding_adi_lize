import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // three.js & r3f tidak butuh transpile, tapi pastikan paket ESM ikut di-bundle dengan benar
  transpilePackages: ["three"],
};

export default nextConfig;

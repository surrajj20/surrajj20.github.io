/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export: GitHub Pages serves plain files, there is no Node server.
  output: "export",
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
  // Without these two, `next dev` writes an AGENTS.md file on every start.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;

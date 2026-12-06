/**
 * Static export: `npm run build` writes a plain HTML/CSS/JS site to ./out,
 * which any static host (GitHub Pages, Netlify, Vercel) can serve.
 *
 * For a GitHub Pages *project* site (username.github.io/repo-name), set the
 * NEXT_PUBLIC_BASE_PATH env var to "/repo-name". Leave it empty for a user
 * site (username.github.io) or a custom domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import { SITE_URL } from "./src/config.ts";
import { renderPage } from "./src/html.ts";

function seoBodies(): { robots: string; sitemap: string } {
  const sitemapUrl = SITE_URL
    ? `${SITE_URL.replace(/\/$/, "")}/sitemap.xml`
    : "/sitemap.xml";
  const loc = SITE_URL ? `${SITE_URL.replace(/\/$/, "")}/` : "/";
  return {
    robots: `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`,
    sitemap: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${loc}</loc>\n    <changefreq>monthly</changefreq>\n  </url>\n</urlset>\n`,
  };
}

function writeSeoFiles(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  const { robots, sitemap } = seoBodies();
  writeFileSync(resolve(outDir, "robots.txt"), robots);
  writeFileSync(resolve(outDir, "sitemap.xml"), sitemap);
}

function kindHandsPlugin(): Plugin {
  return {
    name: "bluegrass-honeydo-html",
    transformIndexHtml: {
      order: "pre",
      handler() {
        return renderPage();
      },
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const { robots, sitemap } = seoBodies();
        if (req.url === "/robots.txt") {
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          res.end(robots);
          return;
        }
        if (req.url === "/sitemap.xml") {
          res.setHeader("Content-Type", "application/xml; charset=utf-8");
          res.end(sitemap);
          return;
        }
        next();
      });
    },
    closeBundle() {
      writeSeoFiles(resolve("dist"));
    },
  };
}

export default defineConfig({
  plugins: [kindHandsPlugin()],
  build: {
    sourcemap: false,
  },
});

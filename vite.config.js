import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function resolveSiteUrl() {
  const raw =
    process.env.VITE_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    '';
  if (!raw) return '';
  const cleaned = raw.replace(/\/+$/, '');
  return /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
}

function seoMetaPlugin() {
  const siteUrl = resolveSiteUrl();

  return {
    name: 'recursionviz-seo-meta',
    transformIndexHtml(html) {
      const canonicalTag = siteUrl
        ? `<link rel="canonical" href="${siteUrl}/" />`
        : '';
      const ogUrlTag = siteUrl
        ? `<meta property="og:url" content="${siteUrl}/" />`
        : '';
      return html
        .replace('__CANONICAL_TAG__', canonicalTag)
        .replace('__OG_URL_TAG__', ogUrlTag)
        .replaceAll('__ASSET_BASE__', siteUrl);
    },
    writeBundle(options) {
      const outDir = options.dir || path.resolve('dist');
      const robotsPath = path.join(outDir, 'robots.txt');
      const sitemapPath = path.join(outDir, 'sitemap.xml');

      if (fs.existsSync(robotsPath)) {
        const robotsContent = fs.readFileSync(robotsPath, 'utf8');
        fs.writeFileSync(
          robotsPath,
          robotsContent.replaceAll('__SITE_URL__', siteUrl),
          'utf8'
        );
      }
      if (fs.existsSync(sitemapPath)) {
        const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
        fs.writeFileSync(
          sitemapPath,
          sitemapContent.replaceAll('__SITE_URL__', siteUrl),
          'utf8'
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), seoMetaPlugin()],
});

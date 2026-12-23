const fs = require('fs');
const path = require('path');
const { publicRoutes } = require('./public-routes');

const SITE_URL = 'https://frogtradingpost.com';
const root = path.join(__dirname, '..');

function locFor(routePath) {
  return routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;
}

function sitemapXml() {
  const urls = publicRoutes
    .map((routePath) => `  <url><loc>${locFor(routePath)}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function main() {
  const xml = sitemapXml();
  fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), xml);
  const buildDir = path.join(root, 'build');
  if (fs.existsSync(buildDir)) {
    fs.writeFileSync(path.join(buildDir, 'sitemap.xml'), xml);
  }
  console.log(`Wrote sitemap with ${publicRoutes.length} public URLs.`);
}

main();

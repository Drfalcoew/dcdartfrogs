/**
 * After the CRA build, open every public route in headless Chrome and write
 * the rendered HTML to build/<path>/index.html. Crawlers then get a real
 * title, canonical, and page body without executing the SPA first.
 *
 * Direct S3 requests still need the CloudFront Function in
 * infra/cloudfront-spa-rewrite.js so /guides loads /guides/index.html.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { prerenderRoutes } = require('./public-routes');

const root = path.join(__dirname, '..');
const buildDir = path.join(root, 'build');
const chromeCandidates = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/local/bin/google-chrome',
].filter(Boolean);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function chromePath() {
  const found = chromeCandidates.find((candidate) => fs.existsSync(candidate));
  if (!found) {
    throw new Error('Chrome is required to prerender HTML. Set CHROME_PATH.');
  }
  return found;
}

function serveBuild() {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
    let filePath = path.join(buildDir, safePath);

    if (safePath.endsWith('/')) {
      filePath = path.join(filePath, 'index.html');
    }

    if (!filePath.startsWith(buildDir)) {
      res.writeHead(403);
      res.end();
      return;
    }

    fs.stat(filePath, (err, stats) => {
      if (!err && stats.isFile()) {
        const ext = path.extname(filePath);
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
        return;
      }

      const fallback = path.join(buildDir, 'index.html');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(fallback).pipe(res);
    });
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

function outputPath(routePath) {
  if (routePath === '/') {
    return path.join(buildDir, 'index.html');
  }
  return path.join(buildDir, routePath.slice(1), 'index.html');
}

function assertPage(routePath, html) {
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) {
    throw new Error(`${routePath} prerendered with ${h1Count} H1 tags`);
  }
  if (!html.includes('rel="canonical"')) {
    throw new Error(`${routePath} is missing a canonical tag`);
  }
  if (!html.includes('https://frogtradingpost.com')) {
    throw new Error(`${routePath} is missing the apex canonical host`);
  }
  if (!html.includes('G-GSKVMN9VP2')) {
    throw new Error(`${routePath} is missing the GA4 measurement ID`);
  }
  if (html.includes('id="root"></div>') || html.includes('id="root"/>')) {
    throw new Error(`${routePath} still has an empty root`);
  }
}

async function main() {
  if (!fs.existsSync(path.join(buildDir, 'index.html'))) {
    throw new Error('build/index.html is missing. Run the React build first.');
  }
  if (!fs.existsSync(path.join(buildDir, '404.html'))) {
    throw new Error('build/404.html is missing. public/404.html should copy into the build.');
  }

  const { server, port } = await serveBuild();
  const browser = await puppeteer.launch({
    executablePath: chromePath(),
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });

    for (const routePath of prerenderRoutes) {
      const url = `http://127.0.0.1:${port}${routePath}`;
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
      await page.waitForSelector('h1', { timeout: 15000 });
      const html = await page.content();
      assertPage(routePath, html);

      const dest = outputPath(routePath);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, html);
      console.log(`Prerendered ${routePath}`);
    }
  } finally {
    await browser.close();
    server.close();
  }

  const missing = prerenderRoutes.filter((routePath) => !fs.existsSync(outputPath(routePath)));
  if (missing.length) {
    throw new Error(`Prerender missed: ${missing.join(', ')}`);
  }

  console.log(`Wrote rendered HTML for ${prerenderRoutes.length} routes.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

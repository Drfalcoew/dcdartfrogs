# DC Dart Frogs

Shop and care-note site for DC Dart Frogs. Drew prints conversion kits for Petco Imagitarium aquariums in California. The site does not sell frogs.

Canonical host: `https://dcdartfrogs.com` (no `www`).

## Develop

```bash
npm ci
npm start
```

## Production build

```bash
npm run build
```

The static site is the `build/` folder. The build writes a rendered `index.html` for every public route, plus `sitemap.xml`, `robots.txt`, and `404.html`.

Drew deploys manually:

```bash
npm run build
aws s3 sync build/ s3://dcdartfrogs.com --delete
aws cloudfront create-invalidation --distribution-id E7V4MAWDY211L --paths "/*"
```

`--delete` removes objects in the bucket that are not in `build/`. Do not point it at a bucket that holds anything else.

## CloudFront routes

`npm run build` writes files such as `build/guides/index.html`. A direct request for `/guides` still looks up the S3 object `guides` unless CloudFront rewrites it.

After deploy, attach `infra/cloudfront-spa-rewrite.js` as a viewer-request CloudFront Function so `/guides` loads `/guides/index.html`. Then map 403 and 404 to `/404.html` with HTTP status 404.

Until that rewrite exists, extensionless URLs return S3’s XML 404 on refresh or when a crawler opens the URL directly.

## Shop path

Kit URLs are built from `SHOP_BASE_PATH` in `src/data/paths.ts`. It is empty while the shop lives at the site root. When the community forum takes `/`, set that constant to `/shop`. This README does not move the shop.

## Facts left open

- Public city: pages say California. Beaumont is not on the live site.
- No public phone number.
- No street address.
- This site does not sell frogs, fruit fly cultures, or reviews.

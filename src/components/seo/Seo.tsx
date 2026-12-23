import { useEffect } from 'react';
import { site } from '../../data/site';

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  robots?: string;
};

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const canonicalUrl = (path = '/'): string => {
  if (!path || path === '/') {
    return `${site.url}/`;
  }
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
};

export const Seo: React.FC<SeoProps> = ({
  title,
  description,
  path = '/',
  image = '/og-frogtradingpost.png',
  type = 'website',
  robots = 'index,follow',
}) => {
  useEffect(() => {
    document.title = title;
    const url = canonicalUrl(path);
    const imageUrl = image.startsWith('http') ? image : `${site.url}${image}`;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', site.name);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:image:width', image.includes('og-frogtradingpost') ? '1200' : '');
    upsertMeta('property', 'og:image:height', image.includes('og-frogtradingpost') ? '630' : '');
    upsertMeta('property', 'og:image:alt', 'Frog Trading Post trading community and marketplace');
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
  }, [title, description, path, image, type, robots]);

  return null;
};

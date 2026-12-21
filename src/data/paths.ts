/**
 * Shop URLs live here so the store can sit under /shop while the community
 * hub uses the site root. Old kit URLs still redirect to these paths.
 */
export const SHOP_BASE_PATH = '/shop';

const withShopBase = (path: string): string => {
  const suffix = !path || path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  const joined = `${SHOP_BASE_PATH}${suffix}`;
  return joined === '' ? '/' : joined;
};

/** Home of the current shop. */
export const shopHomePath = withShopBase('/');

export const kitPath = (slug: string): string => withShopBase(`/${slug}`);

export const shopListingPath = '/shop';

export const LEGACY_KIT_PATHS = {
  '10-gallon': '/10-gallon',
  '20-gallon': '/20-gallon',
} as const;

/**
 * Shop URLs live here so the store can move under /shop later.
 * Leave SHOP_BASE_PATH empty while kits are sold from the site root.
 * When the forum takes the root, set this to '/shop'. Do not change it in this pass.
 */
export const SHOP_BASE_PATH = '';

const withShopBase = (path: string): string => {
  const suffix = !path || path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  const joined = `${SHOP_BASE_PATH}${suffix}`;
  return joined === '' ? '/' : joined;
};

/** Home of the current shop. Becomes /shop after the forum move. */
export const shopHomePath = withShopBase('/');

export const kitPath = (slug: string): string => withShopBase(`/${slug}`);

export const shopListingPath = '/shop';

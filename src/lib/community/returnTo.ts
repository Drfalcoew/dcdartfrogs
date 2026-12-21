const KEY = 'dcdf-return-to';

const safePath = (value: string | null | undefined): string | null => {
  if (!value || !value.startsWith('/') || value.startsWith('//')) {
    return null;
  }
  if (value.startsWith('/login') || value.startsWith('/auth')) {
    return null;
  }
  return value;
};

export const currentPath = (): string =>
  `${window.location.pathname}${window.location.search}${window.location.hash}`;

export const rememberReturnTo = (path = currentPath()): void => {
  const next = safePath(path);
  if (next) {
    sessionStorage.setItem(KEY, next);
  }
};

export const consumeReturnTo = (fallback = '/'): string => {
  const stored = safePath(sessionStorage.getItem(KEY));
  sessionStorage.removeItem(KEY);
  return stored ?? fallback;
};

export const loginHref = (path = currentPath()): string => {
  rememberReturnTo(path);
  return `/login?next=${encodeURIComponent(path)}`;
};

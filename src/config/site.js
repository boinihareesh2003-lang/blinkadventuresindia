const FALLBACK_SITE_URL = 'https://blink-adventures.vercel.app';

const configuredSiteUrl = (import.meta.env.VITE_SITE_URL || FALLBACK_SITE_URL).trim();

export const SITE_URL = configuredSiteUrl.replace(/\/+$/, '');

export const toAbsoluteUrl = (path = '/') => {
  const normalizedPath = `/${String(path || '/').replace(/^\/+/, '')}`;
  return normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
};

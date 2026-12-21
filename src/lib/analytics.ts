import { Kit, site } from '../data/site';

type EventParams = Record<string, string | number | boolean | undefined | object>;

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
const UTM_STORAGE_KEY = 'dcd_utm';
const recent = new Map<string, number>();

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsItem = {
  item_id: string;
  item_name: string;
  price: number;
  quantity: number;
  item_brand: string;
  item_category: string;
};

export const itemFromKit = (kit: Kit): AnalyticsItem => ({
  item_id: kit.slug,
  item_name: kit.name,
  price: Number(kit.price),
  quantity: 1,
  item_brand: site.name,
  item_category: 'Aquarium conversion kit',
});

const trackingOn = () => site.gaMeasurementId.trim().length > 0;

export const captureUtm = () => {
  if (typeof window === 'undefined') {
    return;
  }
  const params = new URLSearchParams(window.location.search);
  const found: Record<string, string> = {};
  UTM_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) {
      found[key] = value;
    }
  });
  if (Object.keys(found).length === 0) {
    return;
  }
  window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found));
};

const storedUtm = (): Record<string, string> => {
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
};

const onceRecently = (key: string, windowMs = 800) => {
  const now = Date.now();
  const previous = recent.get(key) ?? 0;
  if (now - previous < windowMs) {
    return false;
  }
  recent.set(key, now);
  return true;
};

export const gtagEvent = (name: string, params: EventParams = {}) => {
  if (!trackingOn() || typeof window.gtag !== 'function') {
    return;
  }
  const utm = storedUtm();
  window.gtag('event', name, { ...utm, ...params });
};

export const initAnalytics = () => {
  if (!trackingOn() || typeof window === 'undefined') {
    return;
  }
  if (window.gtag) {
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
    functionality_storage: 'granted',
    security_storage: 'granted',
  });
  window.gtag('js', new Date());
  window.gtag('config', site.gaMeasurementId, { send_page_view: false });

  if (document.querySelector(`script[src*="googletagmanager.com/gtag/js"]`)) {
    return;
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(site.gaMeasurementId)}`;
  document.head.appendChild(script);
};

export const trackPageView = (pagePath: string) => {
  if (!onceRecently(`page:${pagePath}`)) {
    return;
  }
  gtagEvent('page_view', {
    page_path: pagePath,
    page_location: `${window.location.origin}${pagePath}`,
    page_title: document.title,
  });
};

export const trackViewItem = (kit: Kit, itemListName: string) => {
  const key = `view:${window.location.pathname}:${kit.slug}`;
  if (!onceRecently(key, 2000)) {
    return;
  }
  const item = itemFromKit(kit);
  gtagEvent('view_item', {
    currency: 'USD',
    value: item.price,
    item_list_name: itemListName,
    items: [item],
  });
};

export const trackSelectItem = (kit: Kit, itemListName: string) => {
  const item = itemFromKit(kit);
  gtagEvent('select_item', {
    item_list_name: itemListName,
    items: [item],
  });
};

export const trackBeginCheckout = (kit: Kit) => {
  const item = itemFromKit(kit);
  gtagEvent('begin_checkout', {
    currency: 'USD',
    value: item.price,
    items: [item],
    transport_type: 'beacon',
  });
};

export const trackLead = (topicId: string) => {
  gtagEvent('generate_lead', {
    form_id: 'order',
    lead_type: topicId,
    currency: 'USD',
    transport_type: 'beacon',
  });
};

export const trackOutbound = (url: URL) => {
  gtagEvent('click', {
    link_url: url.protocol === 'mailto:' ? 'mailto' : url.toString(),
    link_domain: url.protocol === 'mailto:' ? 'mailto' : url.hostname,
    outbound: true,
    transport_type: 'beacon',
  });
};

export const trackPurchase = (kit: Kit, transactionId: string) => {
  const storageKey = `dcd_purchase_${transactionId}`;
  if (window.sessionStorage.getItem(storageKey)) {
    return false;
  }
  window.sessionStorage.setItem(storageKey, '1');
  const item = itemFromKit(kit);
  gtagEvent('purchase', {
    transaction_id: transactionId,
    currency: 'USD',
    value: item.price,
    items: [item],
  });
  return true;
};

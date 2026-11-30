import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { kits } from '../data/site';
import {
  captureUtm,
  initAnalytics,
  trackBeginCheckout,
  trackOutbound,
  trackPageView,
} from '../lib/analytics';

const Analytics = () => {
  const location = useLocation();
  const path = `${location.pathname}${location.search}`;

  useEffect(() => {
    captureUtm();
    initAnalytics();
  }, []);

  useEffect(() => {
    const handle = window.setTimeout(() => {
      trackPageView(path);
    }, 0);
    return () => window.clearTimeout(handle);
  }, [path]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const anchor = target.closest('a');
      if (!anchor) {
        return;
      }
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('/')) {
        return;
      }
      let url: URL;
      try {
        url = new URL(anchor.href);
      } catch {
        return;
      }
      const kit = kits.find((item) => item.stripeUrl && anchor.href.startsWith(item.stripeUrl));
      if (kit) {
        trackBeginCheckout(kit);
        return;
      }
      if (url.protocol !== 'http:' && url.protocol !== 'https:' && url.protocol !== 'mailto:') {
        return;
      }
      if (url.protocol !== 'mailto:' && url.hostname === window.location.hostname) {
        return;
      }
      trackOutbound(url);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
};

export default Analytics;
